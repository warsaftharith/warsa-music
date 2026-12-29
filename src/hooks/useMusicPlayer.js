
import { useState } from "react";
import { tracks } from "../data/tracks";

export default function useMusicPlayer(availableTracks = tracks) {
  const [currentTrack, setCurrentTrack] = useState(null);
  const [playbackQueue, setPlaybackQueue] = useState(availableTracks);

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
    setCurrentTrack(track);
  }

  // repeatAll = true means repeat the entire current queue.
  function nextTrack(shuffle = false, repeatAll = false) {
    const queue = currentTrack
      ? playbackQueue
      : availableTracks;

    if (!queue.length) {
      setCurrentTrack(null);
      return;
    }

    if (!currentTrack) {
      setCurrentTrack(queue[0]);
      return;
    }

    const currentIndex = queue.findIndex(
      (track) => track.id === currentTrack.id
    );

    if (currentIndex === -1) {
      setCurrentTrack(null);
      return;
    }

    if (shuffle && queue.length > 1) {
      const possibleTracks = queue.filter(
        (track) => track.id !== currentTrack.id
      );

      const randomTrack =
        possibleTracks[
          Math.floor(Math.random() * possibleTracks.length)
        ];

      setCurrentTrack(randomTrack);
      return;
    }

    const nextIndex = currentIndex + 1;

    if (nextIndex >= queue.length) {
      if (repeatAll) {
        setCurrentTrack(queue[0]);
      } else {
        setCurrentTrack(null);
      }

      return;
    }

    setCurrentTrack(queue[nextIndex]);
  }

  function previousTrack() {
    const queue = currentTrack
      ? playbackQueue
      : availableTracks;

    if (!queue.length) return;

    if (!currentTrack) {
      setCurrentTrack(queue[0]);
      return;
    }

    const currentIndex = queue.findIndex(
      (track) => track.id === currentTrack.id
    );

    if (currentIndex === -1) {
      setCurrentTrack(null);
      return;
    }

    const previousIndex =
      (currentIndex - 1 + queue.length) % queue.length;

    setCurrentTrack(queue[previousIndex]);
  }

  return {
    currentTrack,
    playTrack,
    nextTrack,
    previousTrack,
  };
}
