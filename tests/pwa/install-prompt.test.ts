import { describe, expect, it, vi } from "vitest";

import { subscribeInstallPrompt, type BeforeInstallPromptEvent } from "@/lib/pwa/install-prompt";

function createFakePromptEvent(): BeforeInstallPromptEvent {
  const event = new Event("beforeinstallprompt", { cancelable: true });
  return Object.assign(event, {
    prompt: vi.fn(async () => {}),
    userChoice: Promise.resolve({ outcome: "accepted" as const }),
  });
}

describe("subscribeInstallPrompt", () => {
  it("prevents default on beforeinstallprompt and invokes onPrompt", () => {
    const target = new EventTarget();
    const onPrompt = vi.fn();
    const onInstalled = vi.fn();

    const unsubscribe = subscribeInstallPrompt(target, onPrompt, onInstalled);
    const promptEvent = createFakePromptEvent();
    target.dispatchEvent(promptEvent);

    expect(promptEvent.defaultPrevented).toBe(true);
    expect(onPrompt).toHaveBeenCalledTimes(1);
    expect(onPrompt).toHaveBeenCalledWith(promptEvent);
    expect(onInstalled).not.toHaveBeenCalled();

    unsubscribe();
  });

  it("invokes onInstalled when appinstalled fires", () => {
    const target = new EventTarget();
    const onPrompt = vi.fn();
    const onInstalled = vi.fn();

    const unsubscribe = subscribeInstallPrompt(target, onPrompt, onInstalled);
    target.dispatchEvent(new Event("appinstalled"));

    expect(onInstalled).toHaveBeenCalledTimes(1);
    expect(onPrompt).not.toHaveBeenCalled();

    unsubscribe();
  });

  it("removes both beforeinstallprompt and appinstalled listeners on unsubscribe", () => {
    const target = new EventTarget();
    const onPrompt = vi.fn();
    const onInstalled = vi.fn();

    const unsubscribe = subscribeInstallPrompt(target, onPrompt, onInstalled);
    unsubscribe();

    const promptEvent = createFakePromptEvent();
    target.dispatchEvent(promptEvent);
    target.dispatchEvent(new Event("appinstalled"));

    expect(promptEvent.defaultPrevented).toBe(false);
    expect(onPrompt).not.toHaveBeenCalled();
    expect(onInstalled).not.toHaveBeenCalled();
  });
});
