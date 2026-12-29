
import { useState } from "react";
import { tracks } from "../data/tracks";

export default function useMusicPlayer(availableTracks = tracks) {
  const [currentTrack, setCurrentTrack] = useState(null);

  function playTrack(track) {
    if (!track) return;
    setCurrentTrack(track);
  }

  function nextTrack(shuffle = false) {
    if (!availableTracks.length) return;

    if (!currentTrack) {
      setCurrentTrack(availableTracks[0]);
      return;
    }

    const currentIndex = availableTracks.findIndex(
      (track) => track.id === currentTrack.id
    );

    const nextIndex =
      shuffle && availableTracks.length > 1
        ? (currentIndex +
            1 +
            Math.floor(Math.random() * (availableTracks.length - 1))) %
          availableTracks.length
        : (currentIndex + 1) % availableTracks.length;

    setCurrentTrack(availableTracks[nextIndex]);
  }

  function previousTrack() {
    if (!availableTracks.length) return;

    if (!currentTrack) {
      setCurrentTrack(availableTracks[0]);
      return;
    }

    const currentIndex = availableTracks.findIndex(
      (track) => track.id === currentTrack.id
    );

    const previousIndex =
      (currentIndex - 1 + availableTracks.length) %
      availableTracks.length;

    setCurrentTrack(availableTracks[previousIndex]);
  }

  return {
    currentTrack,
    playTrack,
    nextTrack,
    previousTrack,
  };
}
