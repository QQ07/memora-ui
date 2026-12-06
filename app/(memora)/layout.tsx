import { redirect } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { MemoraProvider } from "@/components/memora-context";
import { getCurrentOwner } from "@/lib/auth";

export const instant = false;

export default async function MemoraLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const owner = await getCurrentOwner();
  if (!owner) redirect("/login");

  return (
    <MemoraProvider>
      <AppShell owner={owner}>{children}</AppShell>
    </MemoraProvider>
  );
}
