import "./globals.css";
import type { Metadata } from "next";
import NavBar from "@/components/NavBar";
import { getCurrentUser } from "@/lib/session";

export const metadata: Metadata = {
  title: "Builders — share what you're making",
  description:
    "A simple social feed for builders. Share ideas and project updates, follow the makers you admire.",
};

export const dynamic = "force-dynamic";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const me = getCurrentUser();
  return (
    <html lang="en">
      <body className="min-h-screen font-sans antialiased">
        <NavBar
          me={
            me
              ? { username: me.username, display_name: me.display_name }
              : null
          }
        />
        <main className="mx-auto max-w-2xl px-4 py-6">{children}</main>
        <footer className="mx-auto max-w-2xl px-4 py-10 text-center text-xs text-zinc-500">
          Builders · a minimal space for makers to share progress.
        </footer>
      </body>
    </html>
  );
}
