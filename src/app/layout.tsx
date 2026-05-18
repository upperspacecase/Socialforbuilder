import "./globals.css";
import type { Metadata } from "next";
import NavBar from "@/components/NavBar";
import { getCurrentUser } from "@/lib/session";
import DemoBanner from "@/components/DemoBanner";

export const metadata: Metadata = {
  title: "Builders — share what you're making",
  description:
    "A clickable mockup of a quiet social feed for builders. Share ideas and project updates, follow the makers you admire.",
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
        <DemoBanner />
        <NavBar
          me={
            me
              ? { username: me.username, display_name: me.display_name }
              : null
          }
        />
        <main className="mx-auto max-w-2xl px-4 py-6">{children}</main>
        <footer className="mx-auto max-w-2xl px-4 py-10 text-center text-xs text-zinc-500">
          Builders · a clickable mockup. No database — your session lives in a cookie.
        </footer>
      </body>
    </html>
  );
}
