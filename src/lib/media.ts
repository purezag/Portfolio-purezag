const cache = new Map<string, Promise<HTMLImageElement>>();

export const PORTRAIT_SRC = "/media/me/portrait-800.webp";
export const PORTRAIT_HD_SRC = "/media/me/portrait-1400.webp";
export const ABOUT_SRC = "/media/me/about-1400.webp";

export function loadImage(src: string) {
  const cached = cache.get(src);
  if (cached) return cached;
  const promise = new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.decoding = "async";
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = src;
  });
  cache.set(src, promise);
  return promise;
}

export const previewSrc = (id: string) => `/media/previews/${id}.mp4`;

export const posterSrc = (id: string) => `/media/previews/${id}.webp`;

export const screenSrc = (id: string, index: number, width: 800 | 1600) =>
  `/media/work/${id}/${String(index).padStart(2, "0")}-${width}.webp`;
