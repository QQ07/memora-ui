"use client";

import { CalendarDays } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { PhotoGallery } from "@/components/photo-gallery";
import { useMemora } from "@/components/memora-context";

export default function TimelineView() {
  const { photos } = useMemora();
  const years = [
    ...new Set(photos.map((photo) => photo.year ?? photo.date.slice(-4))),
  ].sort((a, b) => b.localeCompare(a));

  return (
    <>
      <PageHeading
        eyebrow="The shape of a life"
        title="Timeline"
        description="A year-by-year path through the moments you have kept."
        action={
          <div className="flex items-center gap-2 text-[11px] text-[#85877e]">
            <CalendarDays size={15} /> {photos.length} moments
          </div>
        }
      />
      <div className="space-y-10">
        {years.map((year) => {
          const yearPhotos = photos.filter(
            (photo) => (photo.year ?? photo.date.slice(-4)) === year,
          );
          return (
            <section
              key={year}
              className="grid gap-4 md:grid-cols-[115px_minmax(0,1fr)]"
            >
              <div className="flex items-center gap-3 md:block md:pt-1">
                <span className="text-[25px] font-medium tracking-[-1px] text-[#454a41]">
                  {year}
                </span>
                <span className="text-[10px] text-[#989a91]">
                  {yearPhotos.length} memories
                </span>
              </div>
              <div className="border-l border-[#dfdfd6] pl-4 sm:pl-6">
                <PhotoGallery items={yearPhotos} />
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
