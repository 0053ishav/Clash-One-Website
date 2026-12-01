const imageCache = new Map<string, HTMLImageElement>();

/**
 * Starts an image request early and retains the Image instance for this page
 * lifetime. The browser's HTTP cache is then reused by matching <img> elements.
 */
export function preloadImage(src: string): void {
  if (typeof window === "undefined" || imageCache.has(src)) return;

  const image = new Image();
  image.decoding = "async";
  image.src = src;
  imageCache.set(src, image);
}
