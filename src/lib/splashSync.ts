let splashComplete = false;
const listeners = new Set<() => void>();

export function isSplashDone(): boolean {
  return splashComplete;
}

export function markSplashDone(): void {
  if (splashComplete) return;
  splashComplete = true;
  listeners.forEach((fn) => fn());
  listeners.clear();
}

export function onSplashReady(fn: () => void): () => void {
  if (splashComplete) {
    fn();
    return () => {};
  }
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}
