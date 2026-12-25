"use client";

import Image from "next/image";
import { useState } from "react";
import { BookOpen, Check, ImagePlus, PenLine } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeading } from "@/components/page-heading";
import { useMemora } from "@/components/memora-context";

export default function JournalView() {
  const {
    photos,
    journalEntries,
    journalLoadError,
    addJournalEntry,
    searchTerm,
  } = useMemora();
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [photoId, setPhotoId] = useState(photos[0]?.id ?? "");
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const visibleEntries = journalEntries.filter((entry) =>
    `${entry.title} ${entry.excerpt} ${entry.date}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase()),
  );

  const saveEntry = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!title.trim() || !body.trim() || saving) return;
    setSaving(true);
    setSaveError(null);
    try {
      await addJournalEntry({
        title: title.trim(),
        body: body.trim(),
        excerpt:
          body.trim().slice(0, 130) + (body.trim().length > 130 ? "…" : ""),
        date: new Intl.DateTimeFormat("en", {
          month: "long",
          day: "numeric",
          year: "numeric",
        }).format(new Date()),
        photoId,
      });
      setTitle("");
      setBody("");
      setSaved(true);
      window.setTimeout(() => setSaved(false), 2200);
    } catch (error) {
      setSaveError(
        error instanceof Error ? error.message : "Journal entry could not be saved.",
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <PageHeading
        eyebrow="Notes to your future self"
        title="Journal"
        description="A place for the details you don't want to forget."
      />
      <div className="grid items-start gap-8 xl:grid-cols-[minmax(0,1fr)_minmax(330px,0.8fr)]">
        <section
          aria-label="Journal entries"
          className="divide-y divide-[#e9e7df]"
        >
          <div className="mb-2 flex items-center justify-between pb-3">
            <h2 className="text-[12px] font-semibold text-[#4c5048]">
              Your entries
            </h2>
            <span className="text-[10px] text-[#91938a]">
              {visibleEntries.length} entries
            </span>
          </div>
          {journalLoadError && (
            <p role="alert" className="py-3 text-[11px] text-red-700">
              {journalLoadError}
            </p>
          )}
          {visibleEntries.map((entry) => {
            const photo =
              photos.find((item) => item.id === entry.photoId) ?? photos[0];
            return (
              <article key={entry.id} className="flex gap-4 py-5 first:pt-4">
                {photo && (
                  <Image
                    src={photo.src}
                    alt=""
                    width={photo.width}
                    height={photo.height}
                    unoptimized
                    className="size-[76px] shrink-0 rounded-xl object-cover sm:size-[92px]"
                  />
                )}
                <div className="min-w-0 py-0.5">
                  <p className="mb-1.5 text-[9px] font-medium uppercase tracking-[1.2px] text-[#93958b]">
                    {entry.date}
                  </p>
                  <h3 className="text-[14px] font-semibold text-[#3a3e37]">
                    {entry.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-3 text-[11px] leading-[1.7] text-[#777a71]">
                    {entry.body}
                  </p>
                </div>
              </article>
            );
          })}
          {!visibleEntries.length && (
            <p className="py-10 text-center text-[12px] text-[#888a81]">
              No entries match your search.
            </p>
          )}
        </section>

        <form
          onSubmit={saveEntry}
          className="rounded-2xl border border-[#e6e4dc] bg-[#fffefa] p-5 sm:p-6"
        >
          <div className="mb-5 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="grid size-9 place-items-center rounded-xl bg-[#f3eee6] text-[#987b58]">
                <PenLine size={16} />
              </span>
              <div>
                <h2 className="text-[12px] font-semibold text-[#41453e]">
                  A new entry
                </h2>
                <p className="mt-0.5 text-[9px] text-[#92948b]">
                  Write it while it&apos;s still with you
                </p>
              </div>
            </div>
            <BookOpen size={16} className="text-[#a2a397]" />
          </div>
          <label htmlFor="journal-title" className="sr-only">
            Entry title
          </label>
          <input
            id="journal-title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Give this memory a name"
            className="mb-3 h-11 w-full border-b border-[#e9e7df] bg-transparent text-[15px] font-medium text-[#353932] outline-none placeholder:text-[#adaea6] focus:border-[#91a18b]"
          />
          <label htmlFor="journal-body" className="sr-only">
            Journal text
          </label>
          <textarea
            id="journal-body"
            value={body}
            onChange={(event) => setBody(event.target.value)}
            placeholder="What do you want to remember?"
            rows={8}
            className="w-full resize-y bg-transparent py-2 text-[12px] leading-[1.8] text-[#52564f] outline-none placeholder:text-[#a3a49c]"
          />
          {saveError && (
            <p role="alert" className="mt-2 text-[11px] text-red-700">
              {saveError}
            </p>
          )}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[#eeece5] pt-4">
            <label
              className="flex items-center gap-2 text-[10px] text-[#777a71]"
              htmlFor="journal-photo"
            >
              <ImagePlus size={14} /> Add a photo
              <select
                id="journal-photo"
                value={photoId}
                onChange={(event) => setPhotoId(event.target.value)}
                className="max-w-[155px] rounded-md border border-[#e7e5dd] bg-white px-2 py-1.5 text-[10px] outline-none focus:border-[#98a58f]"
              >
                {photos.map((photo) => (
                  <option key={photo.id} value={photo.id}>
                    {photo.location ?? photo.alt}
                  </option>
                ))}
              </select>
            </label>
            <Button
              type="submit"
              size="sm"
              disabled={!title.trim() || !body.trim() || saving}
              className="h-9 rounded-lg px-3.5 text-[10px] font-semibold"
            >
              {saved ? (
                <>
                  <Check size={14} /> Saved
                </>
              ) : (
                saving ? "Saving…" : "Save entry"
              )}
            </Button>
          </div>
        </form>
      </div>
    </>
  );
}
