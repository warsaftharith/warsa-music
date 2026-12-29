
import { Music2, Play } from "lucide-react";

export default function Library({ tracks, onPlay }) {
  const accentStyle = {
    color: "var(--accent-color)",
  };

  return (
    <section className="space-y-6 pb-10">
      {/* Header */}
      <div>
        <h1
          className="text-2xl font-bold sm:text-3xl"
          style={accentStyle}
        >
          My Collection
        </h1>

        <p className="mt-2 text-sm text-zinc-500">
          Your personal music library.
        </p>
      </div>

      {/* Empty State */}
      {tracks.length === 0 ? (
        <div className="rounded-xl bg-white/[0.03] px-5 py-12 text-center">
          <Music2
            size={32}
            className="mx-auto mb-3 text-zinc-500"
          />
          <p className="text-sm text-zinc-400">
            Your library is empty.
          </p>
        </div>
      ) : (
        /* Track Collection */
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
          {tracks.map((track) => (
            <button
              key={track.id}
              type="button"
              onClick={() => onPlay(track)}
              className="group min-w-0 rounded-xl border border-white/[0.05] bg-[#19191f] p-3 text-left transition-colors hover:bg-[#25252e] sm:rounded-2xl sm:p-4"
            >
              {/* Cover */}
              {/* Cover */}
              <div className="group relative mb-3 aspect-square w-full overflow-hidden rounded-lg bg-white/[0.04] sm:rounded-xl">
                {track.cover ? (
                  <img
                    src={track.cover}
                    alt={track.title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center">
                    <Music2
                      size={32}
                      className="text-zinc-400 transition-colors group-hover:text-[var(--accent-color)] sm:size-9"
                    />
                  </div>
                )}

                {/* Play Button */}
                <span className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white text-black opacity-100 transition-colors duration-200 hover:bg-zinc-300 md:opacity-0 md:group-hover:opacity-100">
                  <Play size={18} fill="currentColor" />
                </span>
              </div>

              {/* Track Information */}
              <p
                className="truncate text-sm font-semibold"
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
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
