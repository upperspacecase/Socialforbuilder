import "./globals.css";
import type { Metadata } from "next";
import NavBar from "@/components/NavBar";
import BottomTabBar from "@/components/BottomTabBar";
import DemoBanner from "@/components/DemoBanner";
import { getCurrentUser } from "@/lib/session";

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
      <body className="min-h-screen pb-24 font-sans antialiased md:pb-12">
        <DemoBanner />
        <NavBar
          me={
            me
              ? { username: me.username, display_name: me.display_name }
              : null
          }
        />
        <main className="mx-auto max-w-2xl px-4 py-5">{children}</main>
        {me && (
          <BottomTabBar
            username={me.username}
            displayName={me.display_name}
          />
        )}
      </body>
    </html>
  );
}
