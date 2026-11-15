"use client";

import { PageHeading } from "@/components/page-heading";
import { PhotoGallery } from "@/components/photo-gallery";

export default function MemoriesPage() {
  return (
    <>
      <PageHeading
        eyebrow="Your collection"
        title="Memories"
        description="Every little moment, gathered in one place."
      />
      <PhotoGallery />
    </>
  );
}
