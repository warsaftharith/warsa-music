
import { useEffect, useState } from "react";

import {
  Play,
  ArrowUpRight,
  Clock3,
  Music2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import AddToPlaylistMenu from "../components/AddToPlaylistMenu";

// Download Icons
import DownloadIcon from "../components/download-icons/DownloadIcon";
import DownloadProgressIcon from "../components/download-icons/DownloadProgressIcon";
import DownloadCompleteIcon from "../components/download-icons/DownloadCompleteIcon";

// Artist Skeleton
function ArtistSkeleton() {
  return (
    <div className="flex w-24 shrink-0 animate-pulse flex-col items-center">
      <div className="mb-3 aspect-square w-24 rounded-full bg-white/[0.08]" />
      <div className="h-3 w-16 rounded bg-white/[0.08]" />
      <div className="mt-2 h-2 w-10 rounded bg-white/[0.05]" />
    </div>
  );
}

// Track Skeleton
function TrackSkeleton() {
  return (
    <article className="animate-pulse rounded-2xl border border-white/[0.07] bg-white/[0.035] p-3">
      <div className="mb-4 aspect-square rounded-xl bg-white/[0.08]" />
      <div className="h-3 w-3/4 rounded bg-white/[0.08]" />
      <div className="mt-2 h-2.5 w-1/2 rounded bg-white/[0.05]" />
    </article>
  );
}

// Featured Skeleton
function FeaturedSkeleton() {
  return (
    <div className="absolute inset-0 animate-pulse bg-white/[0.06]">
      <div className="absolute bottom-5 left-5 right-5 space-y-3">
        <div className="h-2 w-32 rounded bg-white/20" />
        <div className="h-5 w-2/3 rounded bg-white/20" />
        <div className="h-3 w-1/3 rounded bg-white/10" />
      </div>
    </div>
  );
}

export default function Home({
  tracks = [],
  artists = [],
  onPlay,
  onDownload,
  isDownloaded,
  isDownloading,
  getDownloadProgress,
  isInstalled = false,
  playlists = [],
  onAddTrackToPlaylist,
  onCreatePlaylist,
  onOpenArtist,
  isStorageLoading = false,
}) {
  const accentStyle = {
    color: "var(--accent-color)",
  };

  const slides = tracks.filter((track) => track.cover);

  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;

    const timer = setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [slides.length]);

  useEffect(() => {
    setActiveSlide(0);
  }, [slides.length]);

  const nextSlide = () => {
    if (slides.length > 1) {
      setActiveSlide((current) => (current + 1) % slides.length);
    }
  };

  const prevSlide = () => {
    if (slides.length > 1) {
      setActiveSlide((current) =>
        (current - 1 + slides.length) % slides.length
      );
    }
  };

  const featuredTrack = slides[activeSlide];

  // Download Icon Renderer
  function renderDownloadIcon(track) {
    const downloaded = isDownloaded?.(track.id);
    const downloading = isDownloading?.(track.id);
    const downloadProgress = getDownloadProgress?.(track.id);

    const percent =
      typeof downloadProgress?.percent === "number"
        ? downloadProgress.percent
        : null;

    if (downloading) {
      if (percent !== null) {
        return (
          <DownloadProgressIcon
            size={36}
            progress={percent}
          />
        );
      }

      return <DownloadIcon size={22} />;
    }

    if (downloaded) {
      return (
        <span className="text-emerald-400">
          <DownloadCompleteIcon size={22} />
        </span>
      );
    }

    return <DownloadIcon size={22} />;
  }

  // Artists that have tracks
  const visibleArtists = artists.filter((artist) =>
    tracks.some((track) =>
      track.artistIds?.includes(artist.id)
    )
  );

  return (
    <div className="space-y-10 pb-10">

      {/* Featured Collection */}
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#242424] via-[#151515] to-[#0b0b0b] p-6 md:p-9">
        <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full bg-white/[0.04] blur-3xl" />

        <div className="relative z-10 grid items-center gap-8 md:grid-cols-2">

          {/* Featured Text */}
          <div className="max-w-xl">
            <h2
              className="mt-7 text-3xl font-bold leading-tight md:text-5xl"
              style={accentStyle}
            >
              Midnight
              <br />
              Sessions.
            </h2>

            <p className="mt-4 max-w-sm text-sm leading-6 text-zinc-400">
              A carefully selected soundtrack for quiet nights,
              deep thoughts, and everything in between.
            </p>

            <button
              onClick={() => tracks[0] && onPlay(tracks[0])}
              disabled={!tracks.length}
              className="mt-7 inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-zinc-300 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Play size={17} fill="currentColor" />
              Start Listening
            </button>
          </div>

          {/* Album Slider */}
          <div className="relative">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04]">

              {featuredTrack ? (
                <>
                  <img
                    key={featuredTrack.id}
                    src={featuredTrack.cover}
                    alt={featuredTrack.album || featuredTrack.title}
                    className="absolute inset-0 h-full w-full animate-[albumFade_700ms_ease] object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />

                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
                    <div className="min-w-0">
                      <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/60">
                        NOW IN YOUR COLLECTION
                      </p>

                      <h3
                        className="truncate text-lg font-bold md:text-xl"
                        style={accentStyle}
                      >
                        {featuredTrack.title}
                      </h3>

                      <p className="mt-1 truncate text-xs text-zinc-300">
                        {featuredTrack.artist}
                      </p>
                    </div>

                    <button
                      onClick={() => onPlay(featuredTrack)}
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-black transition hover:scale-105 hover:bg-zinc-300"
                      aria-label={`Play ${featuredTrack.title}`}
                    >
                      <Play size={19} fill="currentColor" />
                    </button>
                  </div>
                </>
              ) : isStorageLoading ? (
                <FeaturedSkeleton />
              ) : (
                <div className="flex h-full flex-col items-center justify-center text-zinc-500">
                  <Music2 size={48} />
                  <p className="mt-3 text-xs">
                    Your album artwork will appear here
                  </p>
                </div>
              )}
            </div>

            
              {/* Slider Controls */}
              {slides.length > 1 && (
                <div className="mt-4 flex w-full min-w-0 items-center justify-between gap-3">

                  {/* Pagination Dots */}
                  <div className="flex min-w-0 flex-1 items-center overflow-hidden">
                    <div className="flex max-w-full items-center gap-2 overflow-hidden">
                      {slides.map((slide, index) => {
                        // Tampilkan maksimal 7 dots di sekitar posisi aktif
                        const maxDots = 7;
                        const start = Math.max(
                          0,
                          Math.min(
                            activeSlide - Math.floor(maxDots / 2),
                            slides.length - maxDots
                          )
                        );

                        const end = Math.min(start + maxDots, slides.length);

                        if (index < start || index >= end) return null;

                        return (
                          <button
                            key={slide.id}
                            onClick={() => setActiveSlide(index)}
                            aria-label={`Go to slide ${index + 1}`}
                            aria-current={activeSlide === index ? "true" : undefined}
                            className={`h-1.5 shrink-0 rounded-full transition-all duration-300 ${
                              activeSlide === index
                                ? "w-7"
                                : "w-1.5 bg-white/30 hover:bg-white/60"
                            }`}
                            style={
                              activeSlide === index
                                ? { backgroundColor: "var(--accent-color)" }
                                : undefined
                            }
                          />
                        );
                      })}
                    </div>
                  </div>

                  {/* Navigation */}
                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      onClick={prevSlide}
                      type="button"
                      aria-label="Previous album"
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-white transition-colors hover:bg-white/15 active:bg-white/20"
                    >
                      <ChevronLeft size={20} />
                    </button>

                    <button
                      onClick={nextSlide}
                      type="button"
                      aria-label="Next album"
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-white transition-colors hover:bg-white/15 active:bg-white/20"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </div>
                </div>
              )}

          </div>
        </div>
      </section>

      {/* Popular Artists */}
      <section>
        <div className="mb-5">
          <h2
            className="text-lg font-semibold"
            style={accentStyle}
          >
            Popular Artists
          </h2>

          <p className="mt-1 text-xs text-zinc-500">
            Discover artists in your collection
          </p>
        </div>

        <div className="flex gap-6 overflow-x-auto pb-3">
          {visibleArtists.map((artist) => (
            <button
              key={artist.id}
              onClick={() => onOpenArtist?.(artist.id)}
              className="group flex w-24 shrink-0 flex-col items-center text-center"
            >
              <div className="mb-3 aspect-square w-24 overflow-hidden rounded-full border border-white/10 bg-[#202020] transition duration-300 group-hover:border-white/40 group-hover:scale-105">
                <img
                  src={artist.image}
                  alt={artist.name}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>

              <h3
                className="w-full truncate text-sm font-semibold"
                style={accentStyle}
              >
                {artist.name}
              </h3>

              <p className="mt-1 text-[11px] text-zinc-500">
                Artist
              </p>
            </button>
          ))}

          {isStorageLoading &&
            Array.from({ length: 4 }).map((_, index) => (
              <ArtistSkeleton key={`artist-skeleton-${index}`} />
            ))}
        </div>
      </section>

      {/* Your Music */}
      <section>
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2
              className="text-lg font-semibold"
              style={accentStyle}
            >
              My Music
            </h2>

            <p className="mt-1 text-xs text-zinc-500">
              Music available in your collection
            </p>
          </div>

          <span className="text-xs text-zinc-500">
            {tracks.length} tracks
          </span>
        </div>

        {tracks.length > 0 || isStorageLoading ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">

            {/* Existing Tracks */}
            {tracks.map((track) => {
              const downloaded = isDownloaded?.(track.id);
              const downloading = isDownloading?.(track.id);

              return (
                <article
                  key={track.id}
                  className="group rounded-2xl border border-white/[0.07] bg-white/[0.035] p-3 backdrop-blur-xl transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.07]"
                >
                  <div className="relative mb-4 aspect-square overflow-hidden rounded-xl bg-gradient-to-br from-[#303030] to-[#111111]">

                    <div className="absolute right-2 top-2 z-10 flex items-center gap-2">
                      {isInstalled && (
                        <button
                          onClick={() => onDownload?.(track)}
                          disabled={downloaded || downloading}
                          title={
                            downloaded
                              ? "Already downloaded"
                              : downloading
                                ? "Downloading..."
                                : "Download song"
                          }
                          aria-label={`Download ${track.title}`}
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-black/70 text-white transition-colors hover:bg-black disabled:cursor-default disabled:opacity-70"
                        >
                          {renderDownloadIcon(track)}
                        </button>
                      )}

                      <AddToPlaylistMenu
                        track={track}
                        playlists={playlists}
                        onAddTrackToPlaylist={onAddTrackToPlaylist}
                        onCreatePlaylist={onCreatePlaylist}
                      />
                    </div>

                    {track.cover ? (
                      <img
                        src={track.cover}
                        alt={track.album || track.title}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <Music2
                          size={42}
                          className="text-zinc-500"
                        />
                      </div>
                    )}

                    <button
                      onClick={() => onPlay(track)}
                      className="absolute bottom-3 right-3 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white text-black opacity-100 transition-colors duration-200 hover:bg-zinc-300 md:opacity-0 md:group-hover:opacity-100"
                      aria-label={`Play ${track.title}`}
                    >
                      <Play size={19} fill="currentColor" />
                    </button>
                  </div>

                  <h3
                    className="truncate text-sm font-semibold transition group-hover:text-[var(--accent-color)]"
                    style={accentStyle}
                  >
                    {track.title}
                  </h3>

                  <p className="mt-1 truncate text-xs text-zinc-500">
                    {track.artist}
                  </p>
                </article>
              );
            })}

            {/* Loading Skeletons */}
            {isStorageLoading &&
              Array.from({ length: 4 }).map((_, index) => (
                <TrackSkeleton key={`track-skeleton-${index}`} />
              ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-white/10 bg-white/[0.025] px-5 py-12 text-center backdrop-blur-xl">
            <Music2
              className="mx-auto mb-4"
              style={accentStyle}
              size={32}
            />

            <h3
              className="text-sm font-semibold"
              style={accentStyle}
            >
              Your collection is waiting
            </h3>

            <p className="mt-2 text-xs text-zinc-500">
              Add your MP3 files to start building your music library.
            </p>
          </div>
        )}
      </section>

      {/* Collection Information */}
      <section className="glass-panel rounded-2xl p-5">
        <div className="flex items-center gap-3">
          <div
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05]"
            style={accentStyle}
          >
            <Clock3 size={21} />
          </div>

          <div className="flex-1">
            <h3
              className="text-sm font-semibold"
              style={accentStyle}
            >
              Comming soon
            </h3>

            <p className="mt-1 text-xs text-zinc-500">
              Keep your favorite music close.
            </p>
          </div>

          <ArrowUpRight
            style={accentStyle}
            size={19}
          />
        </div>
      </section>
    </div>
  );
}
