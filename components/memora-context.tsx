"use client";

import { createContext, useContext, useMemo, useState } from "react";
import {
  journalEntries,
  photos,
  type JournalEntry,
  type MemoryPhoto,
} from "@/lib/memora-data";

interface MemoraContextValue {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  photos: MemoryPhoto[];
  addPhotos: (files: FileList) => void;
  journalEntries: JournalEntry[];
  addJournalEntry: (entry: Omit<JournalEntry, "id">) => void;
}

const MemoraContext = createContext<MemoraContextValue | null>(null);

export function MemoraProvider({ children }: { children: React.ReactNode }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [localPhotos, setLocalPhotos] = useState<MemoryPhoto[]>([]);
  const [localEntries, setLocalEntries] = useState<JournalEntry[]>([]);

  const value = useMemo(
    () => ({
      searchTerm,
      setSearchTerm,
      photos: [...localPhotos, ...photos],
      addPhotos: (files: FileList) => {
        const additions = Array.from(files)
          .filter((file) => file.type.startsWith("image/"))
          .map((file, index) => ({
            id: `local-${Date.now()}-${index}`,
            src: URL.createObjectURL(file),
            alt: file.name || "Uploaded memory",
            date: new Intl.DateTimeFormat("en", { dateStyle: "medium" }).format(
              new Date(),
            ),
            location: "Recently added",
            width: 1000,
            height: 1200,
            year: String(new Date().getFullYear()),
          }));
        setLocalPhotos((current) => [...additions, ...current]);
      },
      journalEntries: [...localEntries, ...journalEntries],
      addJournalEntry: (entry: Omit<JournalEntry, "id">) => {
        setLocalEntries((current) => [
          { ...entry, id: `entry-${Date.now()}` },
          ...current,
        ]);
      },
    }),
    [localEntries, localPhotos, searchTerm],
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
