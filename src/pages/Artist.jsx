
import {
  ArrowLeft,
  Play,
  Shuffle,
  Music2,
  LoaderCircle,
} from "lucide-react";

import DownloadIcon from "../components/download-icons/DownloadIcon";
import DownloadProgressIcon from "../components/download-icons/DownloadProgressIcon";
import DownloadCompleteIcon from "../components/download-icons/DownloadCompleteIcon";

export default function ArtistPage({
  artist,
  tracks = [],
  onPlay,
  onBack,
  onDownload,
  onDownloadAll,
  isDownloaded,
  isDownloading,
  isDownloadingAll = false,
  getDownloadProgress,
  isInstalled = false,
}) {
  if (!artist) return null;

  const allDownloaded =
    tracks.length > 0 &&
    tracks.every((track) => isDownloaded?.(track.id));

  function handlePlayAll() {
    if (tracks.length > 0) {
      onPlay?.(tracks[0]);
    }
  }

  function handleShuffle() {
    if (tracks.length > 0) {
      const randomTrack =
        tracks[Math.floor(Math.random() * tracks.length)];

      onPlay?.(randomTrack);
    }
  }

  function renderDownloadIcon(track, size = 22) {
    const downloaded = isDownloaded?.(track.id);
    const downloading = isDownloading?.(track.id);

    const downloadProgress = getDownloadProgress?.(track.id);

    const percent =
      typeof downloadProgress?.percent === "number"
        ? downloadProgress.percent
        : null;

    if (downloading) {
      return percent !== null ? (
        <DownloadProgressIcon
          size={size + 8}
          progress={percent}
        />
      ) : (
        <LoaderCircle
          size={size}
          className="animate-spin"
        />
      );
    }

    if (downloaded) {
      return (
        <span className="text-emerald-400">
          <DownloadCompleteIcon size={22} />
        </span>
      );
    }

    return <DownloadIcon size={size + 4} />;
  }

  return (
    <div className="space-y-8 pb-10">
      {/* Back Button */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-sm text-zinc-400 transition hover:text-white"
      >
        <ArrowLeft size={18} />
        Back
      </button>

      {/* Artist Header */}
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-10">
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-end">
          {/* Artist Image */}
          <div className="h-40 w-40 shrink-0 overflow-hidden rounded-full border border-white/10 bg-[#202020] shadow-2xl sm:h-52 sm:w-52">
            {artist.image ? (
              <img
                src={artist.image}
                alt={artist.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center">
                <Music2 size={48} className="text-zinc-600" />
              </div>
            )}
          </div>

          {/* Artist Information */}
          <div className="min-w-0 text-center sm:text-left">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500">
              Artist
            </p>

            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
              {artist.name}
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-400">
              {artist.bio || "Discover music from this artist."}
            </p>

            <p className="mt-4 text-xs text-zinc-500">
              {tracks.length}{" "}
              {tracks.length === 1 ? "song" : "songs"} in your collection
            </p>

            {/* Artist Download Button - Khusus PWA */}
            {isInstalled && (
              <button
                onClick={() => onDownloadAll?.(tracks)}
                disabled={
                  tracks.length === 0 ||
                  isDownloadingAll ||
                  allDownloaded
                }
                className="mt-5 inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.08] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/[0.15] disabled:cursor-not-allowed disabled:opacity-40"
              >
                {isDownloadingAll ? (
                  <LoaderCircle
                    size={17}
                    className="animate-spin"
                  />
                ) : allDownloaded ? (
                  <span className="text-emerald-400">
                    <DownloadCompleteIcon size={21} />
                  </span>
                ) : (
                  <DownloadIcon size={21} />
                )}

                {isDownloadingAll
                  ? "Downloading Artist..."
                  : allDownloaded
                    ? "All Songs Downloaded"
                    : "Download All Songs"}
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Actions */}
      <section className="flex flex-wrap items-center gap-3">
        <button
          onClick={handlePlayAll}
          disabled={tracks.length === 0}
          className="flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-zinc-200 disabled:opacity-40"
        >
          <Play size={17} fill="currentColor" />
          Play All
        </button>

        <button
          onClick={handleShuffle}
          disabled={tracks.length === 0}
          className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-5 py-3 text-sm text-white transition hover:bg-white/10 disabled:opacity-40"
        >
          <Shuffle size={16} />
          Shuffle
        </button>
      </section>

      {/* Track List */}
      <section>
        <div className="mb-5">
          <h2 className="text-lg font-semibold text-white">
            Popular Tracks
          </h2>

          <p className="mt-1 text-xs text-zinc-500">
            Songs from {artist.name}
          </p>
        </div>

        {tracks.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] py-12 text-center">
            <Music2
              size={32}
              className="mx-auto mb-3 text-zinc-600"
            />

            <p className="text-sm text-zinc-400">
              No songs available for this artist yet.
            </p>
          </div>
        ) : (
          <div className="space-y-1">
            {tracks.map((track, index) => {
              const downloaded = isDownloaded?.(track.id);
              const downloading = isDownloading?.(track.id);

              return (
                <div
                  key={track.id}
                  className="group flex items-center gap-3 rounded-xl p-3 transition hover:bg-white/[0.06]"
                >
                  {/* Number */}
                  <span className="w-5 shrink-0 text-center text-xs text-zinc-500">
                    {index + 1}
                  </span>

                  {/* Play Track */}
                  <button
                    type="button"
                    onClick={() => onPlay?.(track)}
                    className="flex min-w-0 flex-1 items-center gap-4 text-left"
                  >
                    {/* Cover */}
                    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-[#202020]">
                      {track.cover ? (
                        <img
                          src={track.cover}
                          alt={track.title}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <Music2 className="m-auto mt-3 text-zinc-500" />
                      )}

                      <div className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 transition group-hover:opacity-100">
                        <Play size={18} fill="white" />
                      </div>
                    </div>

                    {/* Track Information */}
                    <div className="min-w-0 flex-1">
                      <h3 className="truncate text-sm font-medium text-white">
                        {track.title}
                      </h3>

                      <p className="mt-1 truncate text-xs text-zinc-500">
                        {track.artist}
                      </p>
                    </div>

                    {/* Album */}
                    <span className="hidden max-w-[30%] truncate text-xs text-zinc-500 sm:block">
                      {track.album}
                    </span>
                  </button>

                  {/* Individual Download Button - Khusus PWA */}
                  {isInstalled && (
                    <button
                      type="button"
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
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-zinc-400 transition hover:bg-white/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-80"
                    >
                      {renderDownloadIcon(track, 19)}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
