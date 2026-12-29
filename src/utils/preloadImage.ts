const TIMEOUT_MS = 4000;

/** Resolves once an image can be drawn without a flash, or after a few seconds regardless. */
export function preloadImage(src: string): Promise<void> {
  const image = new Image();
  image.src = src;
  const decoded = image.decode().catch(() => undefined);
  const timeout = new Promise<void>((resolve) => {
    window.setTimeout(resolve, TIMEOUT_MS);
  });
  return Promise.race([decoded, timeout]);
}
