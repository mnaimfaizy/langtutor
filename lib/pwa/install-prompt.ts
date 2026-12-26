export interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>;
  readonly userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

/**
 * Subscribes to `beforeinstallprompt` and `appinstalled` on a window-like EventTarget
 * and returns a cleanup function that removes both listeners symmetrically.
 */
export function subscribeInstallPrompt(
  target: Pick<EventTarget, "addEventListener" | "removeEventListener">,
  onPrompt: (event: BeforeInstallPromptEvent) => void,
  onInstalled: () => void,
): () => void {
  const handleBeforeInstallPrompt = (e: Event) => {
    e.preventDefault();
    onPrompt(e as BeforeInstallPromptEvent);
  };
  const handleAppInstalled = () => {
    onInstalled();
  };

  target.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
  target.addEventListener("appinstalled", handleAppInstalled);

  return () => {
    target.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    target.removeEventListener("appinstalled", handleAppInstalled);
  };
}
