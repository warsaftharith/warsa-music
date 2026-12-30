
import {
  Music2,
  Play,
  Search,
  UserRound,
  Heart,
} from "lucide-react";

import DownloadIcon from "../components/download-icons/DownloadIcon";
import DownloadProgressIcon from "../components/download-icons/DownloadProgressIcon";
import DownloadCompleteIcon from "../components/download-icons/DownloadCompleteIcon";

function ArtistSkeleton() {
  return (
    <div className="flex w-full items-center gap-4 rounded-xl px-3 py-3">
      <div className="h-14 w-14 shrink-0 animate-pulse rounded-full bg-white/[0.08]" />

      <div className="min-w-0 flex-1 space-y-2">
        <div className="h-3 w-32 animate-pulse rounded bg-white/[0.08]" />
        <div className="h-2.5 w-14 animate-pulse rounded bg-white/[0.05]" />
      </div>

      <div className="h-7 w-14 animate-pulse rounded-full bg-white/[0.06]" />
    </div>
  );
}

function TrackSkeleton({ isInstalled = false }) {
  return (
    <div className="flex w-full items-center gap-3 rounded-xl px-3 py-3 sm:gap-4">
      <div className="h-14 w-14 shrink-0 animate-pulse rounded-lg bg-white/[0.08]" />

      <div className="min-w-0 flex-1 space-y-2">
        <div className="h-3 w-36 max-w-full animate-pulse rounded bg-white/[0.08]" />
        <div className="h-2.5 w-24 max-w-full animate-pulse rounded bg-white/[0.05]" />
      </div>

      {isInstalled && (
        <div className="h-9 w-9 shrink-0 animate-pulse rounded-full bg-white/[0.06]" />
      )}

      <div className="h-9 w-9 shrink-0 animate-pulse rounded-full bg-white/[0.06]" />
    </div>
  );
}

export default function Discover({
  tracks = [],
  artists = [],
  searchQuery = "",
  isStorageLoading = false,
  onPlay,
  onOpenArtist,
  onDownload,
  isDownloaded,
  isDownloading,
  getDownloadProgress,
  isFavorite,
  onToggleFavorite,
  isInstalled = false,
}) {
  const accentStyle = {
    color: "var(--accent-color)",
  };

  const hasSearch = searchQuery.trim().length > 0;
  const hasResults = tracks.length > 0 || artists.length > 0;

  async function handleDownload(track) {
    if (
      !isInstalled ||
      !track ||
      isDownloaded?.(track.id) ||
      isDownloading?.(track.id)
    ) {
      return;
    }

    await onDownload?.(track);
  }

  function renderDownloadIcon(track) {
    const downloaded = isDownloaded?.(track.id) ?? false;
    const downloading = isDownloading?.(track.id) ?? false;

    const downloadInfo = getDownloadProgress?.(track.id);

    const percent =
      typeof downloadInfo?.percent === "number"
        ? downloadInfo.percent
        : null;

    if (downloaded) {
      return (
        <span
          className="flex h-9 w-9 shrink-0 items-center justify-center text-emerald-400"
          title="Sudah di-download"
          aria-label="Sudah di-download"
        >
          <DownloadCompleteIcon size={19} />
        </span>
      );
    }

    if (downloading) {
      return (
        <span
          className="flex h-9 w-9 shrink-0 items-center justify-center"
          title={
            percent !== null
              ? `Downloading ${Math.round(percent)}%`
              : "Sedang mengunduh"
          }
          aria-label="Sedang mengunduh"
        >
          {percent !== null ? (
            <DownloadProgressIcon
              size={22}
              progress={percent}
            />
          ) : (
            <DownloadIcon size={19} />
          )}
        </span>
      );
    }

    return (
      <button
        type="button"
        onClick={() => handleDownload(track)}
        disabled={!onDownload || !isInstalled}
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-white/10 hover:text-white disabled:cursor-default"
        title="Download lagu"
        aria-label={`Download ${track.title}`}
      >
        <DownloadIcon size={19} />
      </button>
    );
  }

  return (
    <section className="space-y-8 pb-10">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold" style={accentStyle}>
          {hasSearch ? "Search Results" : "Discover"}
        </h1>

        <p className="mt-2 text-sm text-zinc-500">
          {hasSearch
            ? `Showing results for "${searchQuery}"`
            : "Find something that matches your mood."}
        </p>
      </div>

      {/* Artist Results */}
      {hasSearch && (artists.length > 0 || isStorageLoading) && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-white">
              Artists
            </h2>

            <span className="text-xs text-zinc-500">
              {artists.length} artists
            </span>
          </div>

          <div className="divide-y divide-white/[0.05]">
            {artists.map((artist) => (
              <button
                key={artist.id}
                type="button"
                onClick={() => onOpenArtist?.(artist.id)}
                className="group flex w-full items-center gap-4 rounded-xl px-3 py-3 text-left transition hover:bg-white/[0.05]"
              >
                {/* Artist Image */}
                <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full bg-white/[0.06]">
                  {artist.image ? (
                    <img
                      src={artist.image}
                      alt={artist.name}
                      className="h-full w-full object-cover"
                      loading="lazy"
                      onError={(event) => {
                        event.currentTarget.style.display = "none";
                      }}
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center">
                      <UserRound size={25} className="text-zinc-500" />
                    </div>
                  )}
                </div>

                {/* Artist Information */}
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-white transition group-hover:text-[var(--accent-color)]">
                    {artist.name}
                  </p>

                  <p className="mt-1 text-xs text-zinc-500">
                    Artist
                  </p>
                </div>

                <span className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-zinc-400 transition group-hover:border-[var(--accent-color)] group-hover:text-[var(--accent-color)]">
                  View
                </span>
              </button>
            ))}

            {isStorageLoading &&
              Array.from({ length: 3 }).map((_, index) => (
                <ArtistSkeleton key={`artist-skeleton-${index}`} />
              ))}
          </div>
        </div>
      )}

      {/* Track Results */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-white">
            {hasSearch ? "Songs" : "All Music"}
          </h2>

          <span className="text-xs text-zinc-500">
            {tracks.length} songs
          </span>
        </div>

        {(tracks.length > 0 || isStorageLoading) && (
          <div className="divide-y divide-white/[0.05]">
            {tracks.map((track) => {
              const favorite = isFavorite?.(track.id) ?? false;

              return (
                <div
                  key={track.id}
                  className="group flex w-full min-w-0 items-center gap-1 rounded-xl px-2 py-3 transition hover:bg-white/[0.05] sm:gap-3 sm:px-3"
                >
                  {/* Play & Track Information */}
                  <button
                    type="button"
                    onClick={() => onPlay?.(track)}
                    className="flex min-w-0 flex-1 items-center gap-3 text-left sm:gap-4"
                  >
                    {/* Cover */}
                    <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-white/[0.06]">
                      {track.cover ? (
                        <img
                          src={track.cover}
                          alt={track.title}
                          className="h-full w-full object-cover"
                          loading="lazy"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center">
                          <Music2 size={25} className="text-zinc-500" />
                        </div>
                      )}
                    </div>

                    {/* Track Information */}
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-white transition group-hover:text-[var(--accent-color)]">
                        {track.title}
                      </p>

                      <p className="mt-1 truncate text-xs text-zinc-500">
                        {track.artist}
                      </p>
                    </div>
                  </button>

                  {/* Download - khusus PWA */}
                  {isInstalled && renderDownloadIcon(track)}

                  {/* Favorite - website dan PWA */}
                  <button
                    type="button"
                    onClick={() => onToggleFavorite?.(track.id)}
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-white/10 ${
                      favorite
                        ? "text-[var(--accent-color)]"
                        : "text-zinc-500 hover:text-white"
                    }`}
                    title={
                      favorite
                        ? "Remove from Liked Songs"
                        : "Add to Liked Songs"
                    }
                    aria-label={
                      favorite
                        ? `Remove ${track.title} from favorites`
                        : `Add ${track.title} to favorites`
                    }
                  >
                    <Heart
                      size={18}
                      fill={favorite ? "currentColor" : "none"}
                    />
                  </button>

                  {/* Play Indicator */}
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center text-zinc-500 transition group-hover:text-[var(--accent-color)]">
                    <Play size={17} fill="currentColor" />
                  </div>
                </div>
              );
            })}

            {isStorageLoading &&
              Array.from({ length: 4 }).map((_, index) => (
                <TrackSkeleton
                  key={`track-skeleton-${index}`}
                  isInstalled={isInstalled}
                />
              ))}
          </div>
        )}
      </div>

      {/* Empty State */}
      {!hasResults && !isStorageLoading && (
        <div className="rounded-2xl border border-white/[0.05] bg-white/[0.02] px-6 py-12 text-center">
          <Search
            size={32}
            className="mx-auto mb-4 text-zinc-600"
          />

          <p className="text-sm font-medium text-white">
            No results found
          </p>

          <p className="mt-2 text-xs text-zinc-500">
            Try searching with another artist or song name.
          </p>
        </div>
      )}
    </section>
  );
}
