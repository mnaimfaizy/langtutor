import type { Metadata } from "next";
import Link from "next/link";

import { buttonClassName } from "@/ui";

export const metadata: Metadata = {
  title: "Offline — Lang-Tutor",
};

/** Precached fallback shown when a navigation is requested while offline and uncached. */
export default function OfflinePage() {
  return (
    <main className="mx-auto flex min-h-[60vh] w-full max-w-md flex-col items-center justify-center px-6 text-center">
      <h1 className="text-foreground text-xl font-semibold">You are offline</h1>
      <p className="text-muted mt-2 text-sm leading-6">
        This page is not cached yet. Offline mode is read-only — saving progress and AI features
        require a connection. Reconnect to load this page, or return to a cached section below.
      </p>
      <nav aria-label="Offline navigation" className="mt-6 flex flex-wrap justify-center gap-2">
        <Link href="/home" className={buttonClassName({ variant: "primary", size: "md" })}>
          Home
        </Link>
        <Link href="/reading" className={buttonClassName({ variant: "secondary", size: "md" })}>
          Reading
        </Link>
        <Link href="/deck" className={buttonClassName({ variant: "secondary", size: "md" })}>
          Vocabulary deck
        </Link>
      </nav>
    </main>
  );
}
