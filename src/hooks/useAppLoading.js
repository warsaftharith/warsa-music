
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
    let progressTimer;
    let timeoutTimer;

    const imageSources = [
      ...tracks.map((track) => track.cover),
      ...artists.map((artist) => artist.image),
    ].filter(Boolean);

    const uniqueImages = [...new Set(imageSources)];

    function preloadImage(src) {
      return new Promise((resolve) => {
        const image = new Image();
        let completed = false;
        let timeout;

        const finish = () => {
          if (completed) return;

          completed = true;
          clearTimeout(timeout);

          resolve();
        };

        image.onload = finish;
        image.onerror = finish;

        timeout = setTimeout(finish, 4000);

        image.src = src;

        if (image.complete) finish();
      });
    }

    async function loadApp() {
      const startedAt = Date.now();
      const minimumLoadingTime = 800;
      const maximumLoadingTime = 4500;

      let completed = 0;

      const preloadAllImages = Promise.all(
        uniqueImages.map(async (src) => {
          await preloadImage(src);

          completed += 1;

          if (!isMounted) return;

          const percentage =
            uniqueImages.length === 0
              ? 85
              : Math.round(
                  (completed / uniqueImages.length) * 85
                );

          setProgress((previous) =>
            Math.max(previous, percentage)
          );
        })
      );

      // Batas waktu maksimal untuk preload.
      const preloadTimeout = new Promise((resolve) => {
        timeoutTimer = setTimeout(resolve, maximumLoadingTime);
      });

      // Tunggu minimum animasi dan preload,
      // tetapi jangan pernah menunggu terlalu lama.
      await Promise.all([
        Promise.race([
          preloadAllImages,
          preloadTimeout,
        ]),
        new Promise((resolve) =>
          setTimeout(resolve, minimumLoadingTime)
        ),
      ]);

      if (!isMounted) return;

      clearTimeout(timeoutTimer);

      setProgress(100);
      setIsFadingOut(true);

      finishTimer = setTimeout(() => {
        if (isMounted) {
          setIsLoading(false);
        }
      }, 700);
    }

    // Progress awal agar tidak terlihat diam.
    setProgress(5);

    progressTimer = setTimeout(() => {
      if (isMounted) {
        setProgress((previous) =>
          Math.max(previous, 10)
        );
      }
    }, 200);

    loadApp();

    return () => {
      isMounted = false;

      clearTimeout(finishTimer);
      clearTimeout(progressTimer);
      clearTimeout(timeoutTimer);
    };
  }, []);

  return {
    isLoading,
    progress,
    isFadingOut,
  };
}
