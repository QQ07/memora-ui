"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  journalEntries,
  photos,
  type JournalEntry,
  type MemoryPhoto,
} from "@/lib/memora-data";
import { getApiBaseUrl } from "@/lib/api-url";

export type PhotoUploadStatus =
  | { status: "uploading"; progress: number }
  | { status: "success" }
  | { status: "error"; message: string };

interface MemoraContextValue {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  photos: MemoryPhoto[];
  uploadStates: Record<string, PhotoUploadStatus>;
  failedFiles: Record<string, File>;
  addPhotos: (files: FileList) => Promise<void>;
  retryPhotoUpload: (file: File) => Promise<void>;
  deletePhoto: (id: string) => Promise<void>;
  journalEntries: JournalEntry[];
  journalLoadError: string | null;
  addJournalEntry: (entry: Omit<JournalEntry, "id">) => Promise<void>;
}

const MemoraContext = createContext<MemoraContextValue | null>(null);

type ApiJournalEntry = {
  id: string;
  title: string;
  body: string;
  photoId: string | null;
  createdAt: string | number;
};

function mapJournalEntry(entry: ApiJournalEntry): JournalEntry {
  const createdAt = new Date(entry.createdAt);
  return {
    id: entry.id,
    title: entry.title,
    body: entry.body,
    excerpt: entry.body.slice(0, 130) + (entry.body.length > 130 ? "…" : ""),
    date: new Intl.DateTimeFormat("en", {
      month: "long",
      day: "numeric",
      year: "numeric",
    }).format(createdAt),
    photoId: entry.photoId,
  };
}

export function MemoraProvider({ children }: { children: React.ReactNode }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [localPhotos, setLocalPhotos] = useState<MemoryPhoto[]>([]);
  const [localEntries, setLocalEntries] = useState<JournalEntry[]>([]);
  const [journalLoadError, setJournalLoadError] = useState<string | null>(null);
  const [uploadStates, setUploadStates] = useState<
    Record<string, PhotoUploadStatus>
  >({});
  const [failedFiles, setFailedFiles] = useState<Record<string, File>>({});

  useEffect(() => {
    let cancelled = false;
    void fetch(`${getApiBaseUrl()}/api/v1/photos`, {
      credentials: "include",
      cache: "no-store",
    })
      .then(async (response) => {
        if (!response.ok) return;
        const result = (await response.json()) as {
          photos: Array<{
            id: string;
            caption: string | null;
            createdAt: string | number | Date;
            src: string;
          }>;
        };
        if (cancelled) return;
        const additions = result.photos.map((photo) => {
          const createdAt =
            typeof photo.createdAt === "number"
              ? new Date(photo.createdAt)
              : new Date(photo.createdAt);
          return {
            id: photo.id,
            src: `${getApiBaseUrl()}${photo.src}`,
            alt: photo.caption || "Uploaded memory",
            date: new Intl.DateTimeFormat("en", { dateStyle: "medium" }).format(
              createdAt,
            ),
            width: 1000,
            height: 1200,
            year: String(createdAt.getFullYear()),
          };
        });
        setLocalPhotos((current) => {
          const loadedIds = new Set(additions.map((photo) => photo.id));
          return [
            ...additions,
            ...current.filter((photo) => !loadedIds.has(photo.id)),
          ];
        });
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    void fetch(`${getApiBaseUrl()}/api/v1/journal-entries`, {
      credentials: "include",
      cache: "no-store",
    })
      .then(async (response) => {
        if (!response.ok) {
          throw new Error(
            `Journal entries could not be loaded (HTTP ${response.status}).`,
          );
        }
        const result = (await response.json()) as {
          entries: ApiJournalEntry[];
        };
        if (cancelled) return;
        const loadedEntries = result.entries.map(mapJournalEntry);
        const loadedIds = new Set(loadedEntries.map((entry) => entry.id));
        setLocalEntries((current) => [
          ...current.filter((entry) => !loadedIds.has(entry.id)),
          ...loadedEntries,
        ]);
        setJournalLoadError(null);
      })
      .catch((error: unknown) => {
        if (cancelled) return;
        setJournalLoadError(
          error instanceof Error
            ? error.message
            : "Journal entries could not be loaded.",
        );
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const uploadPhoto = (file: File): Promise<void> =>
    new Promise((resolve, reject) => {
      const key = `${file.name}:${file.size}:${file.lastModified}`;
      setUploadStates((current) => ({
        ...current,
        [key]: { status: "uploading", progress: 0 },
      }));
      setFailedFiles((current) => ({ ...current, [key]: file }));

      const xhr = new XMLHttpRequest();
      xhr.open("POST", `${getApiBaseUrl()}/api/v1/photos`, true);
      xhr.withCredentials = true;
      xhr.upload.onprogress = (event) => {
        if (!event.lengthComputable) return;
        const progress = Math.round((event.loaded / event.total) * 100);
        setUploadStates((current) => ({
          ...current,
          [key]: { status: "uploading", progress },
        }));
      };
      xhr.onerror = () => {
        const message = "Upload could not reach the server.";
        setUploadStates((current) => ({
          ...current,
          [key]: { status: "error", message },
        }));
        reject(new Error(message));
      };
      xhr.onload = () => {
        if (xhr.status < 200 || xhr.status >= 300) {
          let message = `Upload failed (${xhr.status}).`;
          try {
            const result = JSON.parse(xhr.responseText) as { error?: string };
            if (result.error) message = result.error;
          } catch {}
          setUploadStates((current) => ({
            ...current,
            [key]: { status: "error", message },
          }));
          reject(new Error(message));
          return;
        }
        setUploadStates((current) => ({
          ...current,
          [key]: { status: "success" },
        }));
        setFailedFiles((current) => {
          const next = { ...current };
          delete next[key];
          return next;
        });
        try {
          const result = JSON.parse(xhr.responseText) as {
            photo: {
              id: string;
              caption: string | null;
              createdAt: string | number | Date;
              src: string;
            };
          };
          const createdAt =
            typeof result.photo.createdAt === "number"
              ? new Date(result.photo.createdAt)
              : new Date(result.photo.createdAt);
          setLocalPhotos((current) => [
            {
              id: result.photo.id,
              src: `${getApiBaseUrl()}${result.photo.src}`,
              alt: result.photo.caption || file.name || "Uploaded memory",
              date: new Intl.DateTimeFormat("en", { dateStyle: "medium" }).format(
                createdAt,
              ),
              width: 1000,
              height: 1200,
              year: String(createdAt.getFullYear()),
            },
            ...current,
          ]);
        } catch {}
        resolve();
      };

      const form = new FormData();
      form.append("file", file);
      xhr.send(form);
    });

  const value = useMemo(
    () => ({
      searchTerm,
      setSearchTerm,
      photos: [...localPhotos, ...photos],
      uploadStates,
      failedFiles,
      addPhotos: async (files: FileList) => {
        await Promise.allSettled(Array.from(files).map(uploadPhoto));
      },
      retryPhotoUpload: async (file: File) => {
        await uploadPhoto(file);
      },
      deletePhoto: async (id: string) => {
        const response = await fetch(
          `${getApiBaseUrl()}/api/v1/photos/${encodeURIComponent(id)}`,
          { method: "DELETE", credentials: "include" },
        );
        if (!response.ok) {
          throw new Error("Could not delete the photo.");
        }
        setLocalPhotos((current) => current.filter((photo) => photo.id !== id));
      },
      journalEntries: [...localEntries, ...journalEntries],
      journalLoadError,
      addJournalEntry: async (entry: Omit<JournalEntry, "id">) => {
        const response = await fetch(
          `${getApiBaseUrl()}/api/v1/journal-entries`,
          {
            method: "POST",
            credentials: "include",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              title: entry.title,
              body: entry.body,
              photoId: localPhotos.some((photo) => photo.id === entry.photoId)
                ? entry.photoId
                : null,
            }),
          },
        );
        if (!response.ok) {
          throw new Error(
            `Journal entry could not be saved (HTTP ${response.status}).`,
          );
        }
        const result = (await response.json()) as { entry: ApiJournalEntry };
        const savedEntry = mapJournalEntry(result.entry);
        setLocalEntries((current) => [
          savedEntry,
          ...current,
        ]);
      },
    }),
    [
      failedFiles,
      journalLoadError,
      localEntries,
      localPhotos,
      searchTerm,
      uploadStates,
    ],
  );

  return (
    <MemoraContext.Provider value={value}>{children}</MemoraContext.Provider>
  );
}

export function useMemora() {
  const context = useContext(MemoraContext);
  if (!context) throw new Error("useMemora must be used within MemoraProvider");
  return context;
}
