
import { useEffect, useRef, useState } from "react";

import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Shuffle,
  Repeat,
  Repeat1,
  Volume2,
  VolumeX,
  Heart,
  ChevronDown,
  Maximize2,
  ListMusic,
  Gauge,
  RotateCcw,
  RotateCw,
  LoaderCircle,
} from "lucide-react";

import DownloadIcon from "./download-icons/DownloadIcon";
import DownloadProgressIcon from "./download-icons/DownloadProgressIcon";
import DownloadCompleteIcon from "./download-icons/DownloadCompleteIcon";

const speeds = [0.5, 0.75, 1, 1.25, 1.5, 2];

export default function MusicPlayer({
  currentTrack,
  onNext,
  onPrevious,
  isFavorite = false,
  onToggleFavorite,

  // Download Props
  onDownload,
  isDownloaded,
  isDownloading,
  getDownloadProgress,
  isInstalled = false,
}) {
  const audioRef = useRef(null);
  const previousVolumeRef = useRef(0.7);

  const accentStyle = {
    color: "var(--accent-color)",
  };

  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [bufferedProgress, setBufferedProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [volume, setVolume] = useState(0.7);
  const [muted, setMuted] = useState(false);
  const [shuffle, setShuffle] = useState(false);
  const [repeatMode, setRepeatMode] = useState(0);

  function cycleRepeat() {
    setRepeatMode((current) => (current + 1) % 3);
  }

  const [expanded, setExpanded] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [showSpeed, setShowSpeed] = useState(false);

  // Current Track Download Status
  const trackIsDownloaded = currentTrack
    ? Boolean(isDownloaded?.(currentTrack.id))
    : false;

  const trackIsDownloading = currentTrack
    ? Boolean(isDownloading?.(currentTrack.id))
    : false;

  const trackDownloadProgress = currentTrack
    ? getDownloadProgress?.(currentTrack.id)
    : null;

  const downloadPercent =
    typeof trackDownloadProgress?.percent === "number"
      ? trackDownloadProgress.percent
      : null;

  const progressPercent = duration
    ? Math.min((progress / duration) * 100, 100)
    : 0;

  const volumeStyle = {
    "--range-progress": `${volume * 100}%`,
  };

  // Download Track - khusus PWA
  async function handleDownload() {
    if (
      !isInstalled ||
      !currentTrack ||
      !onDownload ||
      trackIsDownloaded ||
      trackIsDownloading
    ) {
      return;
    }

    await onDownload(currentTrack);
  }

  // Update buffered progress
  function updateBufferedProgress() {
    const audio = audioRef.current;

    if (!audio || !audio.duration || !audio.buffered.length) {
      setBufferedProgress(0);
      return;
    }

    let bufferedEnd = 0;

    for (let i = 0; i < audio.buffered.length; i++) {
      bufferedEnd = Math.max(bufferedEnd, audio.buffered.end(i));
    }

    const percentage = (bufferedEnd / audio.duration) * 100;

    setBufferedProgress(Math.min(percentage, 100));
  }

  // Load current track
  useEffect(() => {
    const audio = audioRef.current;

    if (!currentTrack || !audio) {
      audio?.pause();
      setPlaying(false);
      setProgress(0);
      setDuration(0);
      setBufferedProgress(0);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setBufferedProgress(0);
    setProgress(0);
    setDuration(0);
    setPlaying(false);

    audio.src = currentTrack.src;
    audio.load();

    audio.play()
      .then(() => setPlaying(true))
      .catch(() => {
        setPlaying(false);
        setIsLoading(false);
      });
  }, [currentTrack]);

  // Volume
  useEffect(() => {
    const audio = audioRef.current;

    if (audio) {
      audio.volume = volume;
      audio.muted = muted;
    }

    if (volume > 0 && !muted) {
      previousVolumeRef.current = volume;
    }
  }, [volume, muted]);

  // Playback speed
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = speed;
    }
  }, [speed]);

  function togglePlay() {
    const audio = audioRef.current;

    if (!audio || !currentTrack || isLoading) return;

    if (audio.paused) {
      audio.play()
        .then(() => setPlaying(true))
        .catch(() => {
          setPlaying(false);
          setIsLoading(false);
        });
    } else {
      audio.pause();
      setPlaying(false);
    }
  }

  // Mute / Unmute
  function toggleMute() {
    if (muted) {
      if (volume === 0) {
        setVolume(previousVolumeRef.current || 0.7);
      }

      setMuted(false);
    } else {
      setMuted(true);
    }
  }

  // Change volume
  function changeVolume(value) {
    setVolume(Math.max(0, Math.min(1, value)));
    setMuted(false);
  }

  // Seek forward / backward
  function seekBy(seconds) {
    const audio = audioRef.current;

    if (!audio || !Number.isFinite(audio.duration)) return;

    const newTime = Math.max(
      0,
      Math.min(audio.currentTime + seconds, audio.duration)
    );

    audio.currentTime = newTime;
    setProgress(newTime);
  }

  function seekAudio(event) {
    const value = Number(event.target.value);

    if (audioRef.current && duration) {
      audioRef.current.currentTime = value;
      setProgress(value);
    }
  }

  // Keyboard shortcuts
  useEffect(() => {
    function handleKeyDown(event) {
      const target = event.target;

      const isTyping =
        target instanceof HTMLElement &&
        target.closest(
          "input, textarea, select, [contenteditable='true']"
        );

      if (isTyping) return;

      if (event.key === "Escape") {
        setExpanded(false);
        setShowSpeed(false);
        return;
      }

      if (event.code === "Space") {
        event.preventDefault();

        if (!event.repeat) {
          togglePlay();
        }

        return;
      }

      if (event.key.toLowerCase() === "m") {
        event.preventDefault();

        if (!event.repeat) {
          toggleMute();
        }

        return;
      }

      if (event.key === "ArrowUp") {
        event.preventDefault();
        changeVolume(volume + 0.05);
        return;
      }

      if (event.key === "ArrowDown") {
        event.preventDefault();
        changeVolume(volume - 0.05);
        return;
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        seekBy(10);
        return;
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        seekBy(-10);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [volume, muted, currentTrack, isLoading]);

  function formatTime(value) {
    if (!Number.isFinite(value)) return "0:00";

    const min = Math.floor(value / 60);
    const sec = Math.floor(value % 60);

    return `${min}:${String(sec).padStart(2, "0")}`;
  }

  if (!currentTrack) return null;

  return (
    <>
      <audio
        ref={audioRef}
        loop={repeatMode === 2}
        onLoadStart={() => setIsLoading(true)}
        onWaiting={() => setIsLoading(true)}
        onCanPlay={() => setIsLoading(false)}
        onPlaying={() => {
          setIsLoading(false);
          setPlaying(true);
        }}
        onLoadedMetadata={(event) => {
          setDuration(event.currentTarget.duration || 0);
          updateBufferedProgress();
        }}
        onProgress={updateBufferedProgress}
        onTimeUpdate={(event) => {
          setProgress(event.currentTarget.currentTime);
          updateBufferedProgress();
        }}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => {
          setPlaying(false);

          if (repeatMode !== 2) {
            onNext(shuffle, repeatMode === 1);
          }
        }}
        onError={() => {
          setIsLoading(false);
          setPlaying(false);
        }}
      />

      {/* MINI PLAYER */}
      <footer
        className="
          fixed bottom-16 left-0 z-50 w-full
          border-t border-white/[0.08]
          bg-black/95 backdrop-blur-2xl
          md:bottom-0 md:h-[88px]
          md:grid md:grid-cols-[1fr_1.5fr_1fr]
          md:items-center md:gap-5 md:px-5
        "
      >
        {/* Track Information */}
        <div className="flex min-w-0 items-center gap-3 px-3 py-2 md:px-0">
          <button
            onClick={() => setExpanded(true)}
            className="flex min-w-0 flex-1 items-center gap-3 text-left"
            aria-label="Open full music player"
          >
            <div className="h-11 w-11 shrink-0 overflow-hidden rounded-lg border border-white/10 bg-white/[0.06] md:h-12 md:w-12 md:rounded-xl">
              {currentTrack.cover ? (
                <img
                  src={currentTrack.cover}
                  alt=""
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-xl text-zinc-400">
                  ♫
                </div>
              )}
            </div>

            <div className="min-w-0">
              <h4
                className="truncate text-xs font-semibold"
                style={accentStyle}
              >
                {currentTrack.title}
              </h4>

              <p className="mt-1 truncate text-[11px] text-zinc-500">
                {currentTrack.artist}
              </p>
            </div>

            <Maximize2
              size={15}
              className="ml-auto hidden shrink-0 text-zinc-500 md:block"
            />
          </button>

          {/* Favorite - Website dan PWA */}
          {onToggleFavorite && (
            <button
              onClick={onToggleFavorite}
              className={isFavorite ? "" : "shrink-0 text-zinc-500 hover:text-white"}
              style={isFavorite ? accentStyle : undefined}
              aria-label="Toggle favorite"
            >
              <Heart
                size={19}
                fill={isFavorite ? "currentColor" : "none"}
              />
            </button>
          )}

          {/* Mobile Controls */}
          <div className="flex shrink-0 items-center gap-3 md:hidden">
            <button
              onClick={onPrevious}
              className="text-zinc-400"
              aria-label="Previous track"
            >
              <SkipBack size={19} />
            </button>

            <button
              onClick={togglePlay}
              disabled={isLoading}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-black disabled:cursor-wait"
              aria-label={isLoading ? "Loading audio" : playing ? "Pause" : "Play"}
            >
              {isLoading ? (
                <LoaderCircle size={18} className="animate-spin text-black" />
              ) : playing ? (
                <Pause size={17} fill="currentColor" />
              ) : (
                <Play size={17} fill="currentColor" />
              )}
            </button>

            <button
              onClick={() => onNext(shuffle, repeatMode === 1)}
              className="text-zinc-400"
              aria-label="Next track"
            >
              <SkipForward size={19} />
            </button>
          </div>
        </div>

        {/* Desktop Controls */}
        <div className="mx-auto hidden w-full max-w-xl md:block">
          <div className="mb-2 flex items-center justify-center gap-4">
            <button
              onClick={() => setShuffle(!shuffle)}
              className={shuffle ? "" : "text-zinc-500 hover:text-white"}
              style={shuffle ? accentStyle : undefined}
              aria-label="Shuffle"
            >
              <Shuffle size={17} />
            </button>

            <button
              onClick={onPrevious}
              className="text-zinc-400 hover:text-white"
              aria-label="Previous track"
            >
              <SkipBack size={19} />
            </button>

            <button
              onClick={() => seekBy(-10)}
              className="flex items-center gap-0.5 text-zinc-400 hover:text-white"
              aria-label="Back 10 seconds"
              title="Back 10 seconds"
            >
              <RotateCcw size={17} />
              <span className="text-[9px]">10</span>
            </button>

            <button
              onClick={togglePlay}
              disabled={isLoading}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-black hover:bg-zinc-300 disabled:cursor-wait"
              aria-label={isLoading ? "Loading audio" : playing ? "Pause" : "Play"}
            >
              {isLoading ? (
                <LoaderCircle size={19} className="animate-spin text-black" />
              ) : playing ? (
                <Pause size={18} fill="currentColor" />
              ) : (
                <Play size={18} fill="currentColor" />
              )}
            </button>

            <button
              onClick={() => seekBy(10)}
              className="flex items-center gap-0.5 text-zinc-400 hover:text-white"
              aria-label="Forward 10 seconds"
              title="Forward 10 seconds"
            >
              <RotateCw size={17} />
              <span className="text-[9px]">10</span>
            </button>

            <button
              onClick={() => onNext(shuffle, repeatMode === 1)}
              className="text-zinc-400 hover:text-white"
              aria-label="Next track"
            >
              <SkipForward size={19} />
            </button>

            <button
              onClick={cycleRepeat}
              className={
                repeatMode === 0
                  ? "text-zinc-500 hover:text-white"
                  : ""
              }
              style={repeatMode !== 0 ? accentStyle : undefined}
              aria-label={
                repeatMode === 0
                  ? "Repeat Off"
                  : repeatMode === 1
                    ? "Repeat All"
                    : "Repeat One"
              }
              title={
                repeatMode === 0
                  ? "Repeat Off"
                  : repeatMode === 1
                    ? "Repeat All"
                    : "Repeat One"
              }
            >
              {repeatMode === 2 ? (
                <Repeat1 size={17} />
              ) : (
                <Repeat size={17} />
              )}
            </button>
          </div>

          {/* Desktop Buffered Progress */}
          <div className="flex items-center gap-3 text-[10px] tabular-nums text-zinc-500">
            <span>{formatTime(progress)}</span>

            <div className="relative h-1.5 min-w-0 flex-1">
              <div className="absolute inset-0 rounded-full bg-white/15" />

              <div
                className="absolute inset-y-0 left-0 rounded-full bg-white/40 transition-[width] duration-300"
                style={{ width: `${bufferedProgress}%` }}
              />

              <div
                className="absolute inset-y-0 left-0 rounded-full transition-[width] duration-150"
                style={{
                  width: `${progressPercent}%`,
                  backgroundColor: "var(--accent-color)",
                }}
              />

              {isLoading && (
                <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-full">
                  <span className="buffer-shimmer absolute inset-y-0 w-1/3" />
                </div>
              )}

              <input
                type="range"
                min="0"
                max={duration || 100}
                value={Math.min(progress, duration || 100)}
                onChange={seekAudio}
                disabled={isLoading || !duration}
                className="buffered-seek-input absolute inset-0 z-10 h-full w-full cursor-pointer disabled:cursor-wait"
              />
            </div>

            <span>{formatTime(duration)}</span>
          </div>
        </div>

        {/* Desktop Volume */}
        <div className="hidden items-center justify-end gap-3 text-zinc-400 md:flex">
          <button
            onClick={toggleMute}
            className="transition hover:text-white"
            style={accentStyle}
            aria-label={muted ? "Unmute" : "Mute"}
            title={muted ? "Unmute (M)" : "Mute (M)"}
          >
            {muted ? <VolumeX size={19} /> : <Volume2 size={19} />}
          </button>

          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={(event) => changeVolume(Number(event.target.value))}
            style={volumeStyle}
            className="range-slider range-slider--volume"
          />

          <span
            className="w-10 text-right text-xs tabular-nums"
            style={accentStyle}
          >
            {Math.round(volume * 100)}%
          </span>
        </div>

        {/* Mobile Buffered Progress */}
        <div className="px-3 pb-2 md:hidden">
          <div className="flex items-center gap-2 text-[9px] tabular-nums text-zinc-500">
            <span>{formatTime(progress)}</span>

            <div className="relative h-1.5 min-w-0 flex-1">
              <div className="absolute inset-0 rounded-full bg-white/15" />

              <div
                className="absolute inset-y-0 left-0 rounded-full bg-white/40 transition-[width] duration-300"
                style={{ width: `${bufferedProgress}%` }}
              />

              <div
                className="absolute inset-y-0 left-0 rounded-full transition-[width] duration-150"
                style={{
                  width: `${progressPercent}%`,
                  backgroundColor: "var(--accent-color)",
                }}
              />

              {isLoading && (
                <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-full">
                  <span className="buffer-shimmer absolute inset-y-0 w-1/3" />
                </div>
              )}

              <input
                type="range"
                min="0"
                max={duration || 100}
                value={Math.min(progress, duration || 100)}
                onChange={seekAudio}
                disabled={isLoading || !duration}
                className="buffered-seek-input absolute inset-0 z-10 h-full w-full cursor-pointer disabled:cursor-wait"
              />
            </div>

            <span>{formatTime(duration)}</span>
          </div>
        </div>
      </footer>

      {/* EXPANDED PLAYER */}
      {expanded && (
        <div
          className="
            fixed inset-0 z-[100]
            flex flex-col overflow-y-auto
            bg-[#090909] text-white
            md:items-center md:justify-center
            md:bg-black/80 md:p-6 md:backdrop-blur-xl
          "
        >
          {/* Desktop Background Artwork */}
          {currentTrack.cover && (
            <div
              className="absolute inset-0 hidden bg-cover bg-center opacity-[0.12] blur-3xl md:block"
              style={{
                backgroundImage: `url("${currentTrack.cover}")`,
              }}
            />
          )}

          <div
            className="
              relative z-10 flex min-h-full w-full flex-1 flex-col
              px-6 pb-8 pt-5
              md:min-h-0 md:max-w-lg md:rounded-3xl
              md:border md:border-white/10 md:bg-[#111111]/95
              md:px-10 md:py-7 md:shadow-2xl
            "
          >
            {/* Header */}
            <div className="flex items-center justify-between">
              <button
                onClick={() => setExpanded(false)}
                className="rounded-full p-2 text-zinc-400 transition hover:bg-white/10 hover:text-white"
                aria-label="Close player"
              >
                <ChevronDown size={25} />
              </button>

              <div className="text-center">
                <p
                  className="text-[10px] font-semibold uppercase tracking-[0.25em]"
                  style={accentStyle}
                >
                  NOW PLAYING
                </p>

                <p className="mt-1 text-xs text-zinc-300">
                  {currentTrack.album || "Unknown Album"}
                </p>
              </div>

              <button
                onClick={() => setShowSpeed(!showSpeed)}
                className="rounded-full p-2 text-zinc-400 transition hover:bg-white/10 hover:text-white"
                style={showSpeed ? accentStyle : undefined}
                aria-label="Playback speed"
              >
                <Gauge size={21} />
              </button>
            </div>

            {/* Album Artwork */}
            <div className="flex flex-1 flex-col items-center justify-center py-8">
              <div
                className="
                  aspect-square w-full max-w-[340px]
                  overflow-hidden rounded-2xl
                  border border-white/10 bg-white/[0.04]
                  shadow-2xl
                "
              >
                {currentTrack.cover ? (
                  <img
                    src={currentTrack.cover}
                    alt={currentTrack.album || currentTrack.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-7xl text-zinc-500">
                    ♫
                  </div>
                )}
              </div>
            </div>

            {/* Song Details */}
            <div className="flex items-center justify-between gap-4">
              <div className="min-w-0">
                <h2
                  className="truncate text-xl font-bold md:text-2xl"
                  style={accentStyle}
                >
                  {currentTrack.title}
                </h2>

                <p className="mt-2 truncate text-sm text-zinc-400">
                  {currentTrack.artist}
                </p>

                <p className="mt-1 truncate text-xs text-zinc-600">
                  {currentTrack.album || "Unknown Album"}
                </p>
              </div>

              {/* Favorite + Download */}
              <div className="flex shrink-0 items-center gap-4">
                {onToggleFavorite && (
                  <button
                    onClick={onToggleFavorite}
                    className={isFavorite ? "" : "text-zinc-500 hover:text-white"}
                    style={isFavorite ? accentStyle : undefined}
                    aria-label="Toggle favorite"
                    title="Favorite"
                  >
                    <Heart
                      size={25}
                      fill={isFavorite ? "currentColor" : "none"}
                    />
                  </button>
                )}

                {/* Download - khusus PWA */}
                {isInstalled && (
                  <button
                    type="button"
                    onClick={handleDownload}
                    disabled={
                      !onDownload ||
                      trackIsDownloaded ||
                      trackIsDownloading
                    }
                    className="
                      flex h-10 w-10 shrink-0
                      items-center justify-center
                      rounded-full
                      transition-colors
                      disabled:cursor-default
                    "
                    style={{
                      color: trackIsDownloaded
                        ? "#34d399"
                        : "white",
                    }}
                    aria-label={
                      trackIsDownloading
                        ? "Downloading track"
                        : trackIsDownloaded
                          ? "Track downloaded"
                          : "Download track"
                    }
                    title={
                      trackIsDownloading
                        ? downloadPercent !== null
                          ? `Downloading ${Math.round(downloadPercent)}%`
                          : "Downloading..."
                        : trackIsDownloaded
                          ? "Downloaded"
                          : "Download"
                    }
                  >
                    {trackIsDownloading ? (
                      downloadPercent !== null ? (
                        <DownloadProgressIcon
                          size={33}
                          progress={downloadPercent}
                        />
                      ) : (
                        <LoaderCircle
                          size={25}
                          className="animate-spin"
                        />
                      )
                    ) : trackIsDownloaded ? (
                      <DownloadCompleteIcon size={28} />
                    ) : (
                      <DownloadIcon size={25} />
                    )}
                  </button>
                )}
              </div>
            </div>

            {/* Buffered Progress */}
            <div className="mt-8">
              <div className="relative h-1.5 w-full">
                <div className="absolute inset-0 rounded-full bg-white/15" />

                <div
                  className="absolute inset-y-0 left-0 rounded-full bg-white/40 transition-[width] duration-300"
                  style={{ width: `${bufferedProgress}%` }}
                />

                <div
                  className="absolute inset-y-0 left-0 rounded-full transition-[width] duration-150"
                  style={{
                    width: `${progressPercent}%`,
                    backgroundColor: "var(--accent-color)",
                  }}
                />

                {isLoading && (
                  <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-full">
                    <span className="buffer-shimmer absolute inset-y-0 w-1/3" />
                  </div>
                )}

                <input
                  type="range"
                  min="0"
                  max={duration || 100}
                  value={Math.min(progress, duration || 100)}
                  onChange={seekAudio}
                  disabled={isLoading || !duration}
                  className="buffered-seek-input absolute inset-0 z-10 h-full w-full cursor-pointer disabled:cursor-wait"
                />
              </div>

              <div className="mt-2 flex justify-between text-[11px] tabular-nums text-zinc-500">
                <span>{formatTime(progress)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>

            {/* Main Controls */}
            <div className="mt-5 flex items-center justify-between">
              <button
                onClick={() => setShuffle(!shuffle)}
                className={shuffle ? "" : "text-zinc-500"}
                style={shuffle ? accentStyle : undefined}
                aria-label="Shuffle"
              >
                <Shuffle size={21} />
              </button>

              <button
                onClick={onPrevious}
                className="text-zinc-300 hover:text-white"
                aria-label="Previous track"
              >
                <SkipBack size={25} />
              </button>

              <button
                onClick={() => seekBy(-10)}
                className="flex items-center gap-0.5 text-zinc-300 hover:text-white"
                aria-label="Back 10 seconds"
              >
                <RotateCcw size={21} />
                <span className="text-[10px]">10</span>
              </button>

              <button
                onClick={togglePlay}
                className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-black transition hover:scale-105"
                aria-label={playing ? "Pause" : "Play"}
              >
                {playing ? (
                  <Pause size={29} fill="currentColor" />
                ) : (
                  <Play size={29} fill="currentColor" />
                )}
              </button>

              <button
                onClick={() => seekBy(10)}
                className="flex items-center gap-0.5 text-zinc-300 hover:text-white"
                aria-label="Forward 10 seconds"
              >
                <RotateCw size={21} />
                <span className="text-[10px]">10</span>
              </button>

              <button
                onClick={() => onNext(shuffle, repeatMode === 1)}
                className="text-zinc-300 hover:text-white"
                aria-label="Next track"
              >
                <SkipForward size={25} />
              </button>

              <button
                onClick={cycleRepeat}
                className={
                  repeatMode === 0
                    ? "text-zinc-500 hover:text-white"
                    : ""
                }
                style={repeatMode !== 0 ? accentStyle : undefined}
                aria-label={
                  repeatMode === 0
                    ? "Repeat Off"
                    : repeatMode === 1
                      ? "Repeat All"
                      : "Repeat One"
                }
                title={
                  repeatMode === 0
                    ? "Repeat Off"
                    : repeatMode === 1
                      ? "Repeat All"
                      : "Repeat One"
                }
              >
                {repeatMode === 2 ? (
                  <Repeat1 size={21} />
                ) : (
                  <Repeat size={21} />
                )}
              </button>
            </div>

            {/* Extra Settings */}
            <div className="mt-8 grid grid-cols-2 gap-3">
              {/* Volume */}
              <div className="min-w-0 rounded-xl border border-white/[0.08] bg-white/[0.04] p-3">
                <div className="mb-3 flex items-center gap-2 text-xs text-zinc-400">
                  <button
                    onClick={toggleMute}
                    style={accentStyle}
                    aria-label={muted ? "Unmute" : "Mute"}
                    title={muted ? "Unmute (M)" : "Mute (M)"}
                  >
                    {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                  </button>

                  Volume

                  <span
                    className="ml-auto tabular-nums"
                    style={accentStyle}
                  >
                    {muted ? "Muted" : `${Math.round(volume * 100)}%`}
                  </span>
                </div>

                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={volume}
                  onChange={(event) => changeVolume(Number(event.target.value))}
                  style={volumeStyle}
                  className="range-slider w-full"
                />
              </div>

              {/* Speed */}
              <div className="relative min-w-0 rounded-xl border border-white/[0.08] bg-white/[0.04] p-3">
                <div className="mb-3 flex items-center gap-2 text-xs text-zinc-400">
                  <Gauge size={16} style={accentStyle} />
                  Playback Speed

                  <span className="ml-auto" style={accentStyle}>
                    {speed}x
                  </span>
                </div>

                <button
                  onClick={() => setShowSpeed(!showSpeed)}
                  className="w-full rounded-lg bg-white/[0.08] px-3 py-2 text-xs text-white transition hover:bg-white/[0.13]"
                >
                  Change Speed
                </button>

                {showSpeed && (
                  <div className="absolute bottom-full left-0 z-20 mb-2 w-full overflow-hidden rounded-xl border border-white/10 bg-[#202020] p-1 shadow-2xl">
                    {speeds.map((value) => (
                      <button
                        key={value}
                        onClick={() => {
                          setSpeed(value);
                          setShowSpeed(false);
                        }}
                        className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-xs transition ${
                          speed === value
                            ? "bg-white/10"
                            : "text-zinc-400 hover:bg-white/5 hover:text-white"
                        }`}
                        style={speed === value ? accentStyle : undefined}
                      >
                        {value}x

                        {speed === value && <span>✓</span>}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Album / Queue Info */}
            <div className="mt-4 flex items-center justify-center gap-2 text-[11px] text-zinc-600">
              <ListMusic size={14} style={accentStyle} />
              <span>Warsa Music Player</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
