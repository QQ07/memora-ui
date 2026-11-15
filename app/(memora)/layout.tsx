import { AppShell } from "@/components/app-shell";
import { MemoraProvider } from "@/components/memora-context";

export default function MemoraLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <MemoraProvider>
      <AppShell>{children}</AppShell>
    </MemoraProvider>
  );
}
