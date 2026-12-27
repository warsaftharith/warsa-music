
import {
  ArrowLeft,
  Play,
  Shuffle,
  Music2,
} from "lucide-react";

export default function ArtistPage({
  artist,
  tracks = [],
  onPlay,
  onBack,
}) {
  if (!artist) return null;

  function handlePlayAll() {
    if (tracks.length > 0) {
      onPlay?.(tracks[0]);
    }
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

          <div className="text-center sm:text-left">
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
              {tracks.length} {tracks.length === 1 ? "song" : "songs"} in your collection
            </p>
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
          onClick={() => {
            if (tracks.length > 0) {
              const randomTrack =
                tracks[Math.floor(Math.random() * tracks.length)];
              onPlay?.(randomTrack);
            }
          }}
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
            <Music2 size={32} className="mx-auto mb-3 text-zinc-600" />
            <p className="text-sm text-zinc-400">
              No songs available for this artist yet.
            </p>
          </div>
        ) : (
          <div className="space-y-1">
            {tracks.map((track, index) => (
              <button
                key={track.id}
                onClick={() => onPlay?.(track)}
                className="group flex w-full items-center gap-4 rounded-xl p-3 text-left transition hover:bg-white/[0.06]"
              >
                <span className="w-5 text-center text-xs text-zinc-500">
                  {index + 1}
                </span>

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

                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-sm font-medium text-white">
                    {track.title}
                  </h3>

                  <p className="mt-1 truncate text-xs text-zinc-500">
                    {track.artist}
                  </p>
                </div>

                <span className="hidden max-w-[30%] truncate text-xs text-zinc-500 sm:block">
                  {track.album}
                </span>
              </button>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
