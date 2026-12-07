import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function safeAssetSrc(src: string): string {
  if (!src) return src;
  try {
    return encodeURI(decodeURI(src));
  } catch {
    return encodeURI(src);
  }
}
