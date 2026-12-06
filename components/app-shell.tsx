"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Archive,
  CalendarDays,
  Camera,
  House,
  Image as ImageIcon,
  Menu,
  Search,
  Settings,
  Sparkles,
  X,
  BookOpen,
  LogOut,
} from "lucide-react";
import { useMemora } from "@/components/memora-context";
import { signOut } from "@/lib/auth-client";
import type { Owner } from "@/lib/auth";

const navigation = [
  { href: "/dashboard", label: "Home", icon: House },
  { href: "/memories", label: "Memories", icon: ImageIcon },
  { href: "/albums", label: "Albums", icon: Archive },
  { href: "/journal", label: "Journal", icon: BookOpen },
  { href: "/timeline", label: "Timeline", icon: CalendarDays },
  { href: "/chat", label: "AI Chat", icon: Sparkles },
];

function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <aside className="flex h-full flex-col border-r border-[var(--line)] bg-[#fbfaf7] px-5 py-7">
      <Link
        href="/dashboard"
        className="mb-10 flex items-center gap-3"
        onClick={onNavigate}
      >
        <span className="grid size-10 place-items-center rounded-[13px] bg-[#596e57] text-white shadow-sm">
          <Camera size={19} strokeWidth={1.8} />
        </span>
        <span className="text-[21px] font-semibold tracking-[-0.7px]">
          memora
        </span>
      </Link>

      <div className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[1.7px] text-[#9a9b91]">
        Your space
      </div>
      <nav aria-label="Main navigation" className="space-y-1">
        {navigation.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={`flex h-11 items-center gap-3 rounded-xl px-3 text-[13px] transition-colors ${
                active
                  ? "bg-[#e9ede5] font-semibold text-[#40563f]"
                  : "text-[#686b63] hover:bg-[#f0efe9] hover:text-[#282c27]"
              }`}
            >
              <Icon size={17} strokeWidth={1.8} />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto space-y-4">
        <div className="rounded-2xl border border-[#e6e5dc] bg-[#f4f3ec] p-4">
          <div className="mb-2 flex items-center gap-2 text-[#586c55]">
            <Sparkles size={15} />
            <span className="text-[11px] font-semibold">
              A little space to remember
            </span>
          </div>
          <p className="text-[11px] leading-[1.65] text-[#777a71]">
            Your moments are yours. Take your time collecting them.
          </p>
        </div>
        <Link
          href="/settings"
          onClick={onNavigate}
          className={`flex h-11 items-center gap-3 rounded-xl px-3 text-[13px] transition-colors ${
            pathname === "/settings"
              ? "bg-[#e9ede5] font-semibold text-[#40563f]"
              : "text-[#686b63] hover:bg-[#f0efe9] hover:text-[#282c27]"
          }`}
          aria-current={pathname === "/settings" ? "page" : undefined}
        >
          <Settings size={17} strokeWidth={1.8} />
          Settings
        </Link>
      </div>
    </aside>
  );
}

export function AppShell({
  children,
  owner,
}: {
  children: React.ReactNode;
  owner: Owner;
}) {
  const { searchTerm, setSearchTerm, addPhotos } = useMemora();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);
  const [dateLabel, setDateLabel] = useState("");
  const [signOutError, setSignOutError] = useState("");

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDateLabel(
        new Intl.DateTimeFormat("en", {
          weekday: "long",
          month: "long",
          day: "numeric",
        }).format(new Date()),
      );
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  async function handleSignOut() {
    setSignOutError("");
    try {
      await signOut();
      router.replace("/login");
      router.refresh();
    } catch {
      setSignOutError("Could not sign out. Please try again.");
    }
  }

  const initials =
    owner.name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0] ?? "")
      .join("")
      .toUpperCase() || owner.email[0]?.toUpperCase() || "M";

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <div className="fixed inset-y-0 left-0 z-30 hidden w-[238px] lg:block">
        <Sidebar />
      </div>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <button
            className="absolute inset-0 bg-black/25"
            aria-label="Close navigation"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative h-full w-[min(290px,84vw)] shadow-2xl">
            <button
              className="absolute right-3 top-4 z-10 grid size-9 place-items-center rounded-full bg-white text-[#666]"
              aria-label="Close navigation"
              onClick={() => setMobileOpen(false)}
            >
              <X size={17} />
            </button>
            <Sidebar onNavigate={() => setMobileOpen(false)} />
          </div>
        </div>
      )}

      <div className="lg:pl-[238px]">
        <header className="sticky top-0 z-20 border-b border-[var(--line)] bg-[rgba(248,247,243,0.94)] px-4 backdrop-blur-md sm:px-7 lg:px-10">
          <div className="mx-auto flex h-[72px] max-w-[1480px] items-center gap-3">
            <button
              className="grid size-10 shrink-0 place-items-center rounded-xl text-[#5e625a] hover:bg-[#eeede7] lg:hidden"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation"
              aria-expanded={mobileOpen}
            >
              <Menu size={19} />
            </button>
            <div className="hidden min-w-0 flex-1 sm:block">
              <p className="truncate text-[12px] text-[#878980]">{dateLabel}</p>
            </div>
            <label className="flex h-10 w-full max-w-[370px] items-center gap-2.5 rounded-xl border border-[#e7e6df] bg-white/75 px-3.5 text-[#8b8d84] transition focus-within:border-[#aab6a5] focus-within:ring-2 focus-within:ring-[#e5ebe2]">
              <Search size={16} aria-hidden="true" />
              <span className="sr-only">Search your memories</span>
              <input
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search your memories..."
                className="w-full bg-transparent text-[12px] text-[#30332e] outline-none placeholder:text-[#999b93]"
                suppressHydrationWarning
              />
              <kbd className="hidden rounded border border-[#e9e8e1] px-1.5 py-0.5 text-[9px] text-[#a2a39b] md:inline">
                ⌘ K
              </kbd>
            </label>
            <button
              className="hidden size-10 shrink-0 place-items-center rounded-xl text-[#72756c] hover:bg-[#eeede7] sm:grid"
              onClick={() => fileInput.current?.click()}
              aria-label="Upload photos"
              title="Upload photos"
            >
              <Camera size={17} />
            </button>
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
            <span className="hidden max-w-[150px] truncate text-[11px] text-[#686b63] md:block">
              {owner.email}
            </span>
            <button
              className="flex h-10 shrink-0 items-center gap-2 rounded-xl px-1.5 text-left hover:bg-[#eeede7] disabled:opacity-60"
              aria-label="Sign out"
              title="Sign out"
              onClick={handleSignOut}
            >
              <span className="grid size-8 place-items-center rounded-full bg-[#ded6c8] text-[10px] font-semibold text-[#625e54]">
                {initials}
              </span>
              <LogOut size={15} className="text-[#686b63]" />
            </button>
          </div>
          {signOutError && (
            <p role="alert" className="pb-2 text-right text-[11px] text-red-700">
              {signOutError}
            </p>
          )}
        </header>
        <main className="mx-auto min-h-[calc(100vh-72px)] max-w-[1480px] px-4 py-8 sm:px-7 sm:py-10 lg:px-10">
          {children}
        </main>
      </div>
    </div>
  );
}
