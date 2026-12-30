
import { Heart, Music2 } from "lucide-react";

import DownloadIcon from "../components/download-icons/DownloadIcon";
import DownloadProgressIcon from "../components/download-icons/DownloadProgressIcon";
import DownloadCompleteIcon from "../components/download-icons/DownloadCompleteIcon";

export default function FavoritesPage({
  tracks = [],
  onPlay,
  onDownload,
  isDownloaded,
  isDownloading,
  getDownloadProgress,
  isInstalled = false,
}) {
  const accentStyle = {
    color: "var(--accent-color)",
  };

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
          className="flex h-9 w-9 items-center justify-center text-emerald-400"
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
          className="flex h-9 w-9 items-center justify-center"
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
        disabled={!onDownload}
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-white/10 hover:text-white disabled:cursor-default"
        title="Download lagu"
        aria-label={`Download ${track.title}`}
      >
        <DownloadIcon size={19} />
      </button>
    );
  }

  return (
    <section className="pb-10">
      {/* Header */}
      <div className="mb-6 sm:mb-7">
        <div
          className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white/[0.06] sm:h-14 sm:w-14 sm:rounded-2xl"
          style={accentStyle}
        >
          <Heart size={24} className="sm:size-[26px]" />
        </div>

        <h1
          className="text-2xl font-bold sm:text-3xl"
          style={accentStyle}
        >
          Liked Songs
        </h1>

        <p className="mt-2 text-sm text-zinc-500">
          Your favorite tracks.
        </p>
      </div>

      {/* Favorite Tracks */}
      {tracks.length > 0 ? (
        <div className="space-y-1 sm:space-y-2">
          {tracks.map((track) => (
            <div
              key={track.id}
              className="group flex w-full min-w-0 items-center gap-2 rounded-xl p-2.5 transition-colors hover:bg-white/[0.05] sm:gap-4 sm:p-3"
            >
              {/* Play Button & Cover */}
              <button
                type="button"
                onClick={() => onPlay?.(track)}
                aria-label={`Play ${track.title}`}
                className="flex min-w-0 flex-1 items-center gap-3 text-left sm:gap-4"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white/[0.05] sm:h-12 sm:w-12">
                  {track.cover ? (
                    <img
                      src={track.cover}
                      alt={track.title}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <Music2
                      size={20}
                      className="text-zinc-400 transition-colors group-hover:text-[var(--accent-color)]"
                    />
                  )}
                </div>

                {/* Track Information */}
                <div className="min-w-0 flex-1">
                  <p
                    className="truncate text-sm font-semibold transition-colors group-hover:text-[var(--accent-color)]"
                    style={accentStyle}
                    title={track.title}
                  >
                    {track.title}
                  </p>

                  <p
                    className="mt-1 truncate text-xs text-zinc-500"
                    title={track.artist}
                  >
                    {track.artist}
                  </p>
                </div>
              </button>

              {/* Download - khusus PWA */}
              {isInstalled && renderDownloadIcon(track)}

              {/* Favorite Icon */}
              <Heart
                size={16}
                className="shrink-0 fill-current sm:size-[17px]"
                style={accentStyle}
              />
            </div>
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="rounded-xl bg-white/[0.03] px-5 py-12 text-center">
          <Heart
            size={30}
            className="mx-auto mb-3"
            style={accentStyle}
          />

          <p className="text-sm text-zinc-500">
            You haven't liked any songs yet.
          </p>
        </div>
      )}
    </section>
  );
}
