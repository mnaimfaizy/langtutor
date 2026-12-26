"use client";

import { useEffect, useState } from "react";

import { subscribeInstallPrompt, type BeforeInstallPromptEvent } from "@/lib/pwa/install-prompt";
import { Button } from "@/ui";
import { InstallIcon } from "./icons";

/**
 * Captures the browser's `beforeinstallprompt` event and shows an "Install app" button.
 * Renders nothing after the app is installed or when the browser doesn't support the prompt.
 */
export function PWAInstallButton() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);

  useEffect(() => {
    return subscribeInstallPrompt(
      window,
      (event) => setDeferredPrompt(event),
      () => setDeferredPrompt(null),
    );
  }, []);

  if (!deferredPrompt) return null;

  async function handleInstall() {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === "accepted") setDeferredPrompt(null);
  }

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={() => void handleInstall()}
      aria-label="Install Lang-Tutor as an app"
      className="gap-1.5 px-2.5 sm:px-3"
    >
      <InstallIcon className="size-4" />
      <span className="hidden sm:inline">Install app</span>
    </Button>
  );
}
