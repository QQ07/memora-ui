"use client";

import { useState } from "react";
import { Check, LockKeyhole, Save, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeading } from "@/components/page-heading";

export default function SettingsView() {
  const [name, setName] = useState("Alex Morgan");
  const [email, setEmail] = useState("alex@example.com");
  const [weekStartsMonday, setWeekStartsMonday] = useState(true);
  const [compactGallery, setCompactGallery] = useState(false);
  const [saved, setSaved] = useState(false);

  const save = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2200);
  };

  return (
    <>
      <PageHeading
        eyebrow="Make it yours"
        title="Settings"
        description="A few details about your Memora space."
      />
      <form onSubmit={save} className="max-w-[800px]">
        <section className="border-b border-[#e6e4dc] pb-7">
          <div className="mb-5 flex items-center gap-2 text-[12px] font-semibold text-[#454941]">
            <UserRound size={15} className="text-[#75846e]" /> Profile
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="text-[10px] font-medium text-[#686b63]">
              Your name
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="mt-2 h-11 w-full rounded-xl border border-[#e5e3db] bg-[#fffefa] px-3 text-[12px] font-normal text-[#363a33] outline-none focus:border-[#9baa95] focus:ring-2 focus:ring-[#e9eee6]"
              />
            </label>
            <label className="text-[10px] font-medium text-[#686b63]">
              Email address
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="mt-2 h-11 w-full rounded-xl border border-[#e5e3db] bg-[#fffefa] px-3 text-[12px] font-normal text-[#363a33] outline-none focus:border-[#9baa95] focus:ring-2 focus:ring-[#e9eee6]"
              />
            </label>
          </div>
          <p className="mt-3 text-[10px] text-[#92948b]">
            Your profile is private to this local preview.
          </p>
        </section>

        <section className="border-b border-[#e6e4dc] py-7">
          <div className="mb-5 flex items-center gap-2 text-[12px] font-semibold text-[#454941]">
            <LockKeyhole size={15} className="text-[#75846e]" /> Preferences
          </div>
          <label className="flex cursor-pointer items-center justify-between gap-5 py-2">
            <span>
              <span className="block text-[11px] font-medium text-[#51554d]">
                Start the week on Monday
              </span>
              <span className="mt-1 block text-[10px] text-[#898b82]">
                Adjust calendar and date displays.
              </span>
            </span>
            <input
              type="checkbox"
              checked={weekStartsMonday}
              onChange={(event) => setWeekStartsMonday(event.target.checked)}
              className="size-4 accent-[#596e57]"
            />
          </label>
          <label className="mt-3 flex cursor-pointer items-center justify-between gap-5 py-2">
            <span>
              <span className="block text-[11px] font-medium text-[#51554d]">
                Tighter photo spacing
              </span>
              <span className="mt-1 block text-[10px] text-[#898b82]">
                Use a denser layout in your gallery.
              </span>
            </span>
            <input
              type="checkbox"
              checked={compactGallery}
              onChange={(event) => setCompactGallery(event.target.checked)}
              className="size-4 accent-[#596e57]"
            />
          </label>
        </section>

        <section className="flex flex-wrap items-center justify-between gap-4 py-7">
          <p className="max-w-md text-[10px] leading-5 text-[#898b82]">
            Memora is a frontend-only preview. Profile and preference changes
            are not sent to a server.
          </p>
          <Button
            type="submit"
            className="h-10 rounded-xl px-4 text-[11px] font-semibold"
          >
            {saved ? (
              <>
                <Check size={14} /> Saved locally
              </>
            ) : (
              <>
                <Save size={14} /> Save changes
              </>
            )}
          </Button>
        </section>
      </form>
    </>
  );
}
