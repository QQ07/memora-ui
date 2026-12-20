"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  Archive,
  ArrowRight,
  BookOpen,
  Camera,
  ImagePlus,
  MapPin,
  PenLine,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PhotoGallery } from "@/components/photo-gallery";
import { useMemora } from "@/components/memora-context";
import { journalOnThisDay, memoriesOnThisDay } from "@/lib/memora-data";

function SectionHeading({
  title,
  href,
  linkLabel = "See all",
}: {
  title: string;
  href: string;
  linkLabel?: string;
}) {
  return (
    <div className="mb-4 flex items-center justify-between gap-3">
      <h2 className="text-[17px] font-medium tracking-[-0.35px] text-[#30332e]">
        {title}
      </h2>
      <Link
        href={href}
        className="flex items-center gap-1.5 text-[11px] font-medium text-[#727b6b] hover:text-[#354b34]"
      >
        {linkLabel}
        <ArrowRight size={13} />
      </Link>
    </div>
  );
}

export default function DashboardView() {
  const {
    photos,
    journalEntries,
    addPhotos,
    uploadStates,
    failedFiles,
    retryPhotoUpload,
  } = useMemora();
  const fileInput = useRef<HTMLInputElement>(null);
  const [currentDate, setCurrentDate] = useState("");

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setCurrentDate(
        new Intl.DateTimeFormat("en", {
          month: "long",
          day: "numeric",
          year: "numeric",
        }).format(new Date()),
      );
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);
  const onThisDayPhoto = photos.find(
    (photo) => photo.id === journalOnThisDay.photoId,
  );
  const statValues = [
    {
      label: "Photographs",
      value: 248 + Math.max(0, photos.length - 9),
      note: "moments captured",
      icon: Camera,
      color: "#61775c",
    },
    {
      label: "Journal entries",
      value: 36 + Math.max(0, journalEntries.length - 3),
      note: "days in your words",
      icon: BookOpen,
      color: "#a0815c",
    },
    {
      label: "Albums",
      value: 12,
      note: "little collections",
      icon: Archive,
      color: "#657782",
    },
    {
      label: "This month",
      value: 8,
      note: "memories added",
      icon: ImagePlus,
      color: "#9b795d",
    },
  ];

  return (
    <div className="space-y-10">
      <section className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[1.8px] text-[#85887e]">
            {currentDate}
          </p>
          <h1 className="max-w-[620px] font-serif text-[36px] font-normal leading-[1.1] tracking-[-1px] text-[#292c27] sm:text-[44px]">
            Your memories,
            <br className="hidden sm:block" /> all in one place.
          </h1>
          <p className="mt-3 text-[13px] text-[#777a71]">
            A little home for everything worth keeping.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <input
            ref={fileInput}
            type="file"
            accept="image/*"
            multiple
            className="sr-only"
            aria-label="Choose photos to upload"
            onChange={(event) => {
              if (event.target.files) addPhotos(event.target.files);
              event.target.value = "";
            }}
          />
          <Button
            onClick={() => fileInput.current?.click()}
            className="h-10 rounded-xl px-4 text-[11px] font-semibold shadow-sm"
          >
            <Camera size={15} /> Upload photos
          </Button>
        </div>
      </section>

      {Object.keys(uploadStates).length > 0 && (
        <section
          aria-label="Photo upload status"
          className="grid gap-2 rounded-2xl border border-[#e7e5dd] bg-[#fffefa] p-3"
        >
          {Object.entries(uploadStates).map(([key, state]) => {
            const file = failedFiles[key];
            const label =
              file?.name ||
              key.slice(0, key.lastIndexOf(":")) ||
              "Uploaded photo";
            return (
              <div
                key={key}
                className="flex items-center justify-between gap-3 rounded-xl bg-[#f7f7f1] px-3 py-2 text-[11px]"
              >
                <span className="min-w-0 truncate text-[#555950]">{label}</span>
                {state.status === "uploading" && (
                  <span className="shrink-0 text-[#687c62]">
                    {state.progress}%
                  </span>
                )}
                {state.status === "success" && (
                  <span className="shrink-0 text-[#687c62]">Uploaded</span>
                )}
                {state.status === "error" && (
                  <span className="flex shrink-0 items-center gap-2 text-[#9b5b4c]">
                    {state.message}
                    {file && (
                      <button
                        type="button"
                        className="rounded-md border border-[#d8d4c8] bg-white px-2 py-1 text-[#555950]"
                        onClick={() => void retryPhotoUpload(file)}
                      >
                        Retry
                      </button>
                    )}
                  </span>
                )}
              </div>
            );
          })}
        </section>
      )}

      <section aria-label="Quick actions" className="grid gap-3 sm:grid-cols-3">
        <button
          onClick={() => fileInput.current?.click()}
          className="flex min-h-[82px] items-center gap-3.5 rounded-2xl border border-[#e7e5dd] bg-[#fffefa] px-4 text-left transition hover:border-[#cbd3c5] hover:bg-[#fbfcf8]"
        >
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#edf1e9] text-[#5b7356]">
            <ImagePlus size={18} />
          </span>
          <span>
            <span className="block text-[12px] font-semibold text-[#41453e]">
              Upload photos
            </span>
            <span className="mt-1 block text-[10px] text-[#898b82]">
              Add a moment to your vault
            </span>
          </span>
        </button>
        <Link
          href="/journal"
          className="flex min-h-[82px] items-center gap-3.5 rounded-2xl border border-[#e7e5dd] bg-[#fffefa] px-4 transition hover:border-[#d8cbb8] hover:bg-[#fdfbf7]"
        >
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#f3eee6] text-[#987b58]">
            <PenLine size={17} />
          </span>
          <span>
            <span className="block text-[12px] font-semibold text-[#41453e]">
              Write a journal
            </span>
            <span className="mt-1 block text-[10px] text-[#898b82]">
              Put today into words
            </span>
          </span>
        </Link>
        <Link
          href="/albums"
          className="flex min-h-[82px] items-center gap-3.5 rounded-2xl border border-[#e7e5dd] bg-[#fffefa] px-4 transition hover:border-[#cbd4d8] hover:bg-[#f9fbfc]"
        >
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#eaf0f1] text-[#607981]">
            <Archive size={17} />
          </span>
          <span>
            <span className="block text-[12px] font-semibold text-[#41453e]">
              Create an album
            </span>
            <span className="mt-1 block text-[10px] text-[#898b82]">
              Gather moments together
            </span>
          </span>
        </Link>
      </section>

      <section
        aria-label="Memory highlights"
        className="grid grid-cols-2 gap-3 lg:grid-cols-4"
      >
        {statValues.map(({ label, value, note, icon: Icon, color }) => (
          <div
            key={label}
            className="rounded-2xl border border-[#e8e6de] bg-[#fffefa] px-4 py-4 sm:px-5"
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="text-[10px] font-medium text-[#777a71]">
                {label}
              </span>
              <Icon size={16} color={color} strokeWidth={1.7} />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-[27px] font-medium tracking-[-1px] text-[#30332e]">
                {value}
              </span>
              <span className="text-[10px] text-[#9a9b93]">{note}</span>
            </div>
          </div>
        ))}
      </section>

      <section>
        <SectionHeading title="Recent memories" href="/memories" />
        <PhotoGallery items={photos.slice(0, 6)} compact />
      </section>

      <section className="grid gap-8 xl:grid-cols-[1.1fr_0.9fr]">
        <div>
          <SectionHeading
            title="On this day"
            href="/timeline"
            linkLabel="Explore timeline"
          />
          <div className="grid gap-3 sm:grid-cols-2">
            {memoriesOnThisDay.map((memory) => (
              <article
                key={memory.id}
                className="group relative min-h-[190px] overflow-hidden rounded-2xl bg-[#e3e1d8]"
              >
                <Image
                  src={memory.src}
                  alt={memory.alt}
                  width={memory.width}
                  height={memory.height}
                  unoptimized
                  className="absolute inset-0 size-full object-cover transition duration-500 group-hover:scale-[1.035]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#171b15]/75 via-transparent to-transparent" />
                <div className="absolute bottom-0 p-4 text-white">
                  <p className="mb-1 text-[9px] font-semibold uppercase tracking-[1.5px] text-white/75">
                    {memory.date}
                  </p>
                  <p className="line-clamp-1 text-[12px] font-medium">
                    {memory.location ?? memory.alt}
                  </p>
                  {memory.location && (
                    <p className="mt-1 flex items-center gap-1 text-[10px] text-white/75">
                      <MapPin size={10} />
                      {memory.location}
                    </p>
                  )}
                </div>
              </article>
            ))}
            <article className="flex min-h-[190px] items-center gap-4 rounded-2xl border border-[#e8e6de] bg-[#fffefa] p-4 sm:col-span-2">
              {onThisDayPhoto && (
                <Image
                  src={onThisDayPhoto.src}
                  alt=""
                  width={onThisDayPhoto.width}
                  height={onThisDayPhoto.height}
                  unoptimized
                  className="size-[88px] shrink-0 rounded-xl object-cover"
                />
              )}
              <div>
                <p className="mb-1.5 text-[9px] font-semibold uppercase tracking-[1.4px] text-[#91948a]">
                  Journal · {journalOnThisDay.date}
                </p>
                <h3 className="text-[13px] font-semibold text-[#41453e]">
                  {journalOnThisDay.title}
                </h3>
                <p className="mt-1.5 max-w-[360px] text-[10px] leading-[1.7] text-[#82857b]">
                  {journalOnThisDay.excerpt}
                </p>
              </div>
            </article>
          </div>
        </div>
        <div>
          <SectionHeading title="From your journal" href="/journal" />
          <div className="divide-y divide-[#ebe9e2] rounded-2xl border border-[#e8e6de] bg-[#fffefa] px-4 sm:px-5">
            {journalEntries.slice(0, 3).map((entry) => {
              const photo =
                photos.find((item) => item.id === entry.photoId) ?? photos[0];
              return (
                <Link
                  key={entry.id}
                  href="/journal"
                  className="flex gap-3.5 py-4 first:pt-4 last:pb-4"
                >
                  <Image
                    src={photo.src}
                    alt=""
                    width={photo.width}
                    height={photo.height}
                    unoptimized
                    className="size-[60px] shrink-0 rounded-xl object-cover"
                  />
                  <span className="min-w-0 self-center">
                    <span className="block truncate text-[12px] font-semibold text-[#42463f]">
                      {entry.title}
                    </span>
                    <span className="mt-1 line-clamp-2 text-[10px] leading-[1.55] text-[#85877e]">
                      {entry.excerpt}
                    </span>
                    <span className="mt-1.5 block text-[9px] text-[#a0a197]">
                      {entry.date}
                    </span>
                  </span>
                </Link>
              );
            })}
            {journalEntries.length === 0 && (
              <p className="py-8 text-center text-xs text-[#8a8c83]">
                Your first journal entry will feel right at home here.
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
