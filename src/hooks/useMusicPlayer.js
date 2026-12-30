
import { useEffect, useState } from "react";
import { tracks } from "../data/tracks";
import { getDownloadedTrack } from "../utils/downloadStorage";

export default function useMusicPlayer(availableTracks = tracks) {
  const [selectedTrack, setSelectedTrack] = useState(null);
  const [playableTrack, setPlayableTrack] = useState(null);
  const [playbackQueue, setPlaybackQueue] = useState(availableTracks);

  // Resolve audio source: IndexedDB first, online URL as fallback.
  useEffect(() => {
    if (!selectedTrack) {
      setPlayableTrack(null);
      return;
    }

    let cancelled = false;
    let objectUrl = null;

    setPlayableTrack(null);

    async function resolveAudioSource() {
      try {
        const downloaded = await getDownloadedTrack(selectedTrack.id);

        if (cancelled) return;

        if (downloaded?.blob) {
          objectUrl = URL.createObjectURL(downloaded.blob);

          setPlayableTrack({
            ...selectedTrack,
            src: objectUrl,
            isOfflinePlayback: true,
          });

          return;
        }

        setPlayableTrack({
          ...selectedTrack,
          isOfflinePlayback: false,
        });
      } catch (error) {
        console.error("Gagal memeriksa download lokal:", error);

        if (!cancelled) {
          setPlayableTrack({
            ...selectedTrack,
            isOfflinePlayback: false,
          });
        }
      }
    }

    resolveAudioSource();

    return () => {
      cancelled = true;

      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [selectedTrack]);

  function playTrack(track, queueTracks = availableTracks) {
    if (!track) return;

    const validQueue = Array.isArray(queueTracks)
      ? queueTracks.filter(Boolean)
      : [];

    const trackExists = validQueue.some(
      (item) => item.id === track.id
    );

    const nextQueue = trackExists
      ? validQueue
      : [...validQueue, track];

    setPlaybackQueue(nextQueue);
    setSelectedTrack(track);
  }

  // repeatAll = true means repeat the entire current queue.
  function nextTrack(shuffle = false, repeatAll = false) {
    const queue = selectedTrack
      ? playbackQueue
      : availableTracks;

    if (!queue.length) {
      setSelectedTrack(null);
      return;
    }

    if (!selectedTrack) {
      setSelectedTrack(queue[0]);
      return;
    }

    const currentIndex = queue.findIndex(
      (track) => track.id === selectedTrack.id
    );

    if (currentIndex === -1) {
      setSelectedTrack(null);
      return;
    }

    if (shuffle && queue.length > 1) {
      const possibleTracks = queue.filter(
        (track) => track.id !== selectedTrack.id
      );

      const randomTrack =
        possibleTracks[
          Math.floor(Math.random() * possibleTracks.length)
        ];

      setSelectedTrack(randomTrack);
      return;
    }

    const nextIndex = currentIndex + 1;

    if (nextIndex >= queue.length) {
      if (repeatAll) {
        setSelectedTrack(queue[0]);
      } else {
        setSelectedTrack(null);
      }

      return;
    }

    setSelectedTrack(queue[nextIndex]);
  }

  function previousTrack() {
    const queue = selectedTrack
      ? playbackQueue
      : availableTracks;

    if (!queue.length) return;

    if (!selectedTrack) {
      setSelectedTrack(queue[0]);
      return;
    }

    const currentIndex = queue.findIndex(
      (track) => track.id === selectedTrack.id
    );

    if (currentIndex === -1) {
      setSelectedTrack(null);
      return;
    }

    const previousIndex =
      (currentIndex - 1 + queue.length) % queue.length;

    setSelectedTrack(queue[previousIndex]);
  }

  return {
    currentTrack: playableTrack,
    playTrack,
    nextTrack,
    previousTrack,
  };
}
