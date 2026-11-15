"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { MapPin, X } from "lucide-react";
import { useMemora } from "@/components/memora-context";
import type { MemoryPhoto } from "@/lib/memora-data";

export function PhotoGallery({
  items,
  compact = false,
  showCaptions = true,
}: {
  items?: MemoryPhoto[];
  compact?: boolean;
  showCaptions?: boolean;
}) {
  const { photos, searchTerm } = useMemora();
  const [selected, setSelected] = useState<MemoryPhoto | null>(null);
  const source = items ?? photos;
  const filtered = source.filter((photo) =>
    `${photo.alt} ${photo.date} ${photo.location ?? ""}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase()),
  );

  useEffect(() => {
    if (!selected) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selected]);

  return (
    <>
      {filtered.length ? (
        <div
          className={`memory-columns ${compact ? "[columns-width:220px]" : ""}`}
        >
          {filtered.map((photo) => (
            <article
              key={photo.id}
              className="group overflow-hidden rounded-[15px] border border-[#e9e7df] bg-white shadow-[0_2px_8px_rgba(35,38,32,0.025)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_9px_24px_rgba(35,38,32,0.09)]"
            >
              <button
                className="relative block w-full overflow-hidden bg-[#e6e5de] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#687c62]"
                onClick={() => setSelected(photo)}
                aria-label={`View photo: ${photo.alt}, ${photo.date}${photo.location ? `, ${photo.location}` : ""}`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  unoptimized
                  sizes="(max-width: 760px) 50vw, (max-width: 1100px) 33vw, 25vw"
                  className="h-auto w-full object-cover transition duration-500 group-hover:scale-[1.025]"
                />
              </button>
              {showCaptions && (
                <div className="px-3.5 py-3">
                  <p className="text-[11px] font-medium text-[#555950]">
                    {photo.date}
                  </p>
                  {photo.location && (
                    <p className="mt-1 flex items-center gap-1 text-[10px] text-[#92948b]">
                      <MapPin size={11} /> {photo.location}
                    </p>
                  )}
                </div>
              )}
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-[#deded5] px-5 py-14 text-center text-[13px] text-[#85877e]">
          No memories match that search.
        </div>
      )}

      {selected && (
        <div
          className="fixed inset-0 z-[60] grid place-items-center bg-[#171914]/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Photo details"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelected(null);
          }}
        >
          <div className="relative grid max-h-[92vh] w-full max-w-5xl overflow-hidden rounded-2xl bg-[#fbfaf7] shadow-2xl md:grid-cols-[minmax(0,1fr)_290px]">
            <div className="grid max-h-[70vh] min-h-[280px] place-items-center bg-[#22251f] md:max-h-[86vh]">
              <Image
                src={selected.src}
                alt={selected.alt}
                width={selected.width}
                height={selected.height}
                unoptimized
                className="max-h-[70vh] w-full object-contain md:max-h-[86vh]"
              />
            </div>
            <div className="flex flex-col justify-end p-6 md:justify-center md:p-7">
              <button
                className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-white/90 text-[#3c4039] shadow-sm hover:bg-white"
                aria-label="Close photo details"
                onClick={() => setSelected(null)}
              >
                <X size={17} />
              </button>
              <p className="text-[10px] font-semibold uppercase tracking-[1.5px] text-[#87917e]">
                A moment kept
              </p>
              <h2 className="mt-3 text-[19px] font-medium leading-snug text-[#292c27]">
                {selected.alt}
              </h2>
              <p className="mt-3 text-[12px] text-[#777a71]">{selected.date}</p>
              {selected.location && (
                <p className="mt-2 flex items-center gap-1.5 text-[12px] text-[#777a71]">
                  <MapPin size={13} />
                  {selected.location}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
