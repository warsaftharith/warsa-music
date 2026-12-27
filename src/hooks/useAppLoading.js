
import { useEffect, useState } from "react";
import { tracks } from "../data/tracks";
import { artists } from "../data/artists";

export default function useAppLoading() {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    let isMounted = true;
    let finishTimer;

    const imageSources = [
      ...tracks.map((track) => track.cover),
      ...artists.map((artist) => artist.image),
    ].filter(Boolean);

    const uniqueImages = [...new Set(imageSources)];

    function preloadImage(src) {
      return new Promise((resolve) => {
        const image = new Image();
        let completed = false;

        const finish = async () => {
          if (completed) return;
          completed = true;

          try {
            if (image.decode) await image.decode();
          } catch {
            // Tetap lanjut jika gambar gagal didekode.
          }

          resolve();
        };

        image.onload = finish;
        image.onerror = finish;
        image.src = src;

        if (image.complete) finish();
      });
    }

    async function loadApp() {
      const minimumLoadingTime = new Promise((resolve) =>
        setTimeout(resolve, 1800)
      );

      let completed = 0;

      const preloadAllImages = Promise.all(
        uniqueImages.map(async (src) => {
          await preloadImage(src);

          completed += 1;

          if (isMounted) {
            const percentage =
              uniqueImages.length === 0
                ? 100
                : Math.round((completed / uniqueImages.length) * 100);

            setProgress(percentage);
          }
        })
      );

      await Promise.all([preloadAllImages, minimumLoadingTime]);

      if (!isMounted) return;

      setProgress(100);
      setIsFadingOut(true);

      finishTimer = setTimeout(() => {
        if (isMounted) setIsLoading(false);
      }, 700);
    }

    loadApp();

    return () => {
      isMounted = false;
      clearTimeout(finishTimer);
    };
  }, []);

  return {
    isLoading,
    progress,
    isFadingOut,
  };
}
