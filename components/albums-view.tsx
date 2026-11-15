"use client";

import Image from "next/image";
import { useState } from "react";
import { Archive, ArrowLeft, ImagePlus, Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeading } from "@/components/page-heading";
import { PhotoGallery } from "@/components/photo-gallery";
import { useMemora } from "@/components/memora-context";
import { albums as initialAlbums, type MemoryAlbum } from "@/lib/memora-data";

export default function AlbumsView() {
  const { photos } = useMemora();
  const [albumList, setAlbumList] = useState(initialAlbums);
  const [selected, setSelected] = useState<MemoryAlbum | null>(null);
  const [creating, setCreating] = useState(false);
  const [newTitle, setNewTitle] = useState("");

  const createAlbum = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const title = newTitle.trim();
    if (!title) return;
    const album = {
      id: `album-${Date.now()}`,
      title,
      count: 0,
      cover: photos[0]?.src ?? "",
      description: "A new collection, ready for your moments.",
    };
    setAlbumList((current) => [album, ...current]);
    setNewTitle("");
    setCreating(false);
  };

  if (selected) {
    return (
      <div>
        <button
          onClick={() => setSelected(null)}
          className="mb-6 inline-flex items-center gap-2 text-[11px] font-medium text-[#687364] hover:text-[#374a35]"
        >
          <ArrowLeft size={15} /> All albums
        </button>
        <PageHeading
          eyebrow={`${selected.count} photographs`}
          title={selected.title}
          description={selected.description}
        />
        <PhotoGallery
          items={photos.slice(0, Math.max(3, Math.min(photos.length, 6)))}
        />
      </div>
    );
  }

  return (
    <>
      <PageHeading
        eyebrow="Collected moments"
        title="Albums"
        description="A few ways to wander back through your life."
        action={
          <Button
            onClick={() => setCreating(true)}
            className="h-10 rounded-xl px-4 text-[11px] font-semibold"
          >
            <Plus size={15} /> Create album
          </Button>
        }
      />

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {albumList.map((album, index) => (
          <button
            key={album.id}
            onClick={() => setSelected(album)}
            className="group text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#687c62]"
          >
            <div
              className={`relative overflow-hidden rounded-[18px] border border-[#e7e5dd] bg-[#e8e6de] ${index % 3 === 1 ? "aspect-[1.14]" : "aspect-[1.25]"}`}
            >
              {album.cover && (
                <Image
                  src={album.cover}
                  alt=""
                  fill
                  unoptimized
                  sizes="(max-width: 640px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-[1.04]"
                />
              )}
              <span className="absolute bottom-3 right-3 rounded-lg bg-white/90 px-2.5 py-1.5 text-[9px] font-medium text-[#555950] shadow-sm">
                {album.count} photos
              </span>
            </div>
            <div className="flex items-start justify-between gap-3 px-1 pt-3.5">
              <span>
                <span className="block text-[13px] font-semibold text-[#3d413a]">
                  {album.title}
                </span>
                <span className="mt-1 block text-[10px] text-[#85877e]">
                  {album.description}
                </span>
              </span>
              <Archive
                size={16}
                className="mt-0.5 shrink-0 text-[#9a9c92]"
                strokeWidth={1.7}
              />
            </div>
          </button>
        ))}
        <button
          onClick={() => setCreating(true)}
          className="grid min-h-[230px] place-items-center rounded-[18px] border border-dashed border-[#d8d9d0] bg-[#f7f6f1] text-center transition hover:border-[#9ea995] hover:bg-[#f4f5ef]"
        >
          <span className="grid justify-items-center gap-2 text-[#757a70]">
            <span className="grid size-10 place-items-center rounded-full bg-[#e9ede5] text-[#5b7356]">
              <ImagePlus size={18} />
            </span>
            <span className="text-[11px] font-semibold">Make a new album</span>
          </span>
        </button>
      </div>

      {creating && (
        <div
          className="fixed inset-0 z-[60] grid place-items-center bg-[#171914]/45 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="create-album-title"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setCreating(false);
          }}
        >
          <form
            onSubmit={createAlbum}
            className="relative w-full max-w-[410px] rounded-2xl border border-[#e8e6de] bg-[#fffefa] p-6 shadow-2xl"
          >
            <button
              type="button"
              className="absolute right-4 top-4 grid size-8 place-items-center rounded-full text-[#777a71] hover:bg-[#f0efe9]"
              aria-label="Close create album dialog"
              onClick={() => setCreating(false)}
            >
              <X size={16} />
            </button>
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-[1.5px] text-[#85917e]">
              A new collection
            </p>
            <h2
              id="create-album-title"
              className="text-[21px] font-medium text-[#30332e]"
            >
              Name your album
            </h2>
            <label
              className="mt-5 block text-[11px] font-medium text-[#5e625a]"
              htmlFor="album-name"
            >
              Album name
            </label>
            <input
              id="album-name"
              autoFocus
              value={newTitle}
              onChange={(event) => setNewTitle(event.target.value)}
              placeholder="Summer by the sea"
              className="mt-2 h-11 w-full rounded-xl border border-[#e5e3db] bg-white px-3 text-[12px] outline-none focus:border-[#9baa95] focus:ring-2 focus:ring-[#e9eee6]"
            />
            <Button
              type="submit"
              className="mt-5 h-10 w-full rounded-xl text-[11px] font-semibold"
            >
              Create album
            </Button>
          </form>
        </div>
      )}
    </>
  );
}
