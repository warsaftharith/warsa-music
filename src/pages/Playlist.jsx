
import {
  Music2,
  ListMusic,
  Play,
} from "lucide-react";

import DownloadIcon from "../components/download-icons/DownloadIcon";
import DownloadProgressIcon from "../components/download-icons/DownloadProgressIcon";
import DownloadCompleteIcon from "../components/download-icons/DownloadCompleteIcon";

export default function PlaylistPage({
  playlist,
  tracks = [],
  onPlay,
  onDownload,
  isDownloaded,
  isDownloading,
  getDownloadProgress,
  isInstalled = false,
}) {
  if (!playlist) return null;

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

  return (
    <section>
      {/* Playlist Header */}
      <div className="mb-7">
        <div className="mb-5 flex h-32 w-32 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#303030] to-[#111111] sm:h-40 sm:w-40">
          {playlist.cover ? (
            <img
              src={playlist.cover}
              alt={`${playlist.name} cover`}
              className="h-full w-full object-cover"
            />
          ) : (
            <ListMusic
              size={48}
              strokeWidth={1.2}
              className="text-zinc-500"
            />
          )}
        </div>

        <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
          Playlist
        </p>

        <h1
          className="mt-3 text-3xl font-bold"
          style={accentStyle}
        >
          {playlist.name}
        </h1>

        <p className="mt-2 text-sm text-zinc-500">
          {tracks.length} tracks
        </p>
      </div>

      {/* Track List */}
      <div className="space-y-2">
        {tracks.map((track) => {
          const downloaded = isDownloaded?.(track.id) ?? false;
          const downloading = isDownloading?.(track.id) ?? false;

          const downloadInfo = getDownloadProgress?.(track.id);

          const downloadPercent =
            typeof downloadInfo?.percent === "number"
              ? downloadInfo.percent
              : null;

          return (
            <div
              key={track.id}
              className="group flex w-full items-center gap-3 rounded-xl p-3 transition hover:bg-white/[0.05] sm:gap-4"
            >
              {/* Track Cover */}
              <button
                type="button"
                onClick={() => onPlay?.(track)}
                aria-label={`Play ${track.title}`}
                className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white/[0.05]"
              >
                {track.cover ? (
                  <img
                    src={track.cover}
                    alt={track.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <Music2
                    size={20}
                    className="text-zinc-400 transition group-hover:text-white"
                  />
                )}
              </button>

              {/* Track Information */}
              <button
                type="button"
                onClick={() => onPlay?.(track)}
                className="min-w-0 flex-1 text-left"
              >
                <p className="truncate text-sm font-semibold text-white transition group-hover:text-[var(--accent-color)]">
                  {track.title}
                </p>

                <p className="mt-1 truncate text-xs text-zinc-500">
                  {track.artist}
                </p>
              </button>

              {/* Download - khusus PWA */}
              {isInstalled && (
                <div className="flex shrink-0 items-center">
                  {downloaded ? (
                    <span
                      className="flex h-9 w-9 items-center justify-center rounded-full text-emerald-400"
                      title="Sudah di-download"
                      aria-label="Sudah di-download"
                    >
                      <DownloadCompleteIcon size={23} />
                    </span>
                  ) : downloading ? (
                    <span
                      className="flex h-9 w-9 items-center justify-center"
                      title={
                        downloadPercent !== null
                          ? `Downloading ${Math.round(downloadPercent)}%`
                          : "Sedang mengunduh"
                      }
                      aria-label="Sedang mengunduh"
                    >
                      {downloadPercent !== null ? (
                        <DownloadProgressIcon
                          size={30}
                          progress={downloadPercent}
                        />
                      ) : (
                        <DownloadIcon size={15} />
                      )}
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleDownload(track)}
                      disabled={!onDownload}
                      className="flex h-9 w-9 items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-white/10 hover:text-white disabled:cursor-default"
                      title="Download lagu"
                      aria-label={`Download ${track.title}`}
                    >
                      <DownloadIcon size={30} />
                    </button>
                  )}
                </div>
              )}

              {/* Play Button */}
              <button
                type="button"
                onClick={() => onPlay?.(track)}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-white/10 hover:text-white"
                title="Play track"
                aria-label={`Play ${track.title}`}
              >
                <Play size={17} fill="currentColor" />
              </button>
            </div>
          );
        })}

        {/* Empty Playlist */}
        {tracks.length === 0 && (
          <p className="rounded-xl bg-white/[0.03] p-8 text-center text-sm text-zinc-500">
            Playlist ini masih kosong. Tambahkan lagu dari halaman Home atau My Collection.
          </p>
        )}
      </div>
    </section>
  );
}
