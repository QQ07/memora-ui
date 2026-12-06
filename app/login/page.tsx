import { Camera, LockKeyhole } from "lucide-react";
import { LoginForm } from "@/components/login-form";

export default function LoginPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-[var(--background)] px-4 py-12">
      <section className="w-full max-w-[410px] rounded-3xl border border-[#e6e4dc] bg-[#fffefa] p-7 shadow-sm sm:p-9">
        <div className="mb-8 flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-[14px] bg-[#596e57] text-white">
            <Camera size={20} />
          </span>
          <span className="text-[22px] font-semibold tracking-[-0.7px] text-[#292c27]">
            memora
          </span>
        </div>
        <div className="mb-7">
          <p className="mb-2 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[1.5px] text-[#75846e]">
            <LockKeyhole size={13} /> Private space
          </p>
          <h1 className="text-[25px] font-medium tracking-[-0.6px] text-[#292c27]">
            Welcome back
          </h1>
          <p className="mt-2 text-[12px] leading-5 text-[#777a71]">
            Sign in to your personal memory vault.
          </p>
        </div>
        <LoginForm />
      </section>
    </main>
  );
}
