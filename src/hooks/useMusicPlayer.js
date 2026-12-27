
import { useState } from "react";
import { tracks } from "../data/tracks";

export default function useMusicPlayer() {
  const [currentTrack, setCurrentTrack] = useState(null);

  function playTrack(track) {
    if (!track) return;
    setCurrentTrack(track);
  }

  function nextTrack(shuffle = false) {
    if (!tracks.length) return;

    if (!currentTrack) {
      setCurrentTrack(tracks[0]);
      return;
    }

    const currentIndex = tracks.findIndex(
      (track) => track.id === currentTrack.id
    );

    const nextIndex =
      shuffle && tracks.length > 1
        ? (currentIndex +
            1 +
            Math.floor(Math.random() * (tracks.length - 1))) %
          tracks.length
        : (currentIndex + 1) % tracks.length;

    setCurrentTrack(tracks[nextIndex]);
  }

  function previousTrack() {
    if (!tracks.length) return;

    if (!currentTrack) {
      setCurrentTrack(tracks[0]);
      return;
    }

    const currentIndex = tracks.findIndex(
      (track) => track.id === currentTrack.id
    );

    const previousIndex =
      (currentIndex - 1 + tracks.length) % tracks.length;

    setCurrentTrack(tracks[previousIndex]);
  }

  return {
    currentTrack,
    playTrack,
    nextTrack,
    previousTrack,
  };
}
