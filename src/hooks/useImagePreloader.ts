"use client";
import { useEffect, useRef, useState } from "react";

/**
 * Preloads a numbered JPEG sequence from /public/<folder>/
 * frameCount: total number of frames
 * padLength: zero-pad width (default 4 → "0001")
 * ext: file extension (default "jpg")
 */
export function useImagePreloader(
  folder: string,
  frameCount: number,
  padLength = 4,
  ext = "jpg"
) {
  const images = useRef<HTMLImageElement[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let completed = 0;
    const arr: HTMLImageElement[] = [];

    // Reset if it changes
    setLoaded(false);

    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      img.src = `/${folder}/${String(i).padStart(padLength, "0")}.${ext}`;
      img.onload = () => {
        completed++;
        if (completed === frameCount) setLoaded(true);
      };
      img.onerror = () => { 
        completed++; 
        if (completed === frameCount) setLoaded(true); 
      };
      arr.push(img);
    }

    images.current = arr;
  }, [folder, frameCount, padLength, ext]);

  return { images, loaded };
}
