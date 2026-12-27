
import { Music2 } from "lucide-react";

export default function Discover({ tracks, onPlay }) {
  const accentStyle = {
    color: "var(--accent-color)",
  };

  return (
    <section className="space-y-6">
      {/* Header */}
      <div>
        <h1
          className="text-3xl font-bold"
          style={accentStyle}
        >
          Discover
        </h1>

        <p className="mt-2 text-sm text-zinc-500">
          Find something that matches your mood.
        </p>
      </div>

      {/* Track Collection */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {tracks.map((track) => (
          <button
            key={track.id}
            onClick={() => onPlay(track)}
            className="group rounded-2xl border border-white/[0.05] bg-[#19191f] p-4 text-left transition hover:bg-[#25252e]"
          >
            {/* Cover */}
            <div className="mb-3 flex aspect-square items-center justify-center overflow-hidden rounded-xl bg-white/[0.04]">
              {track.cover ? (
                <img
                  src={track.cover}
                  alt={track.title}
                  className="h-full w-full object-cover"
                />
              ) : (
                <Music2
                  size={35}
                  className="text-zinc-400 transition group-hover:text-[var(--accent-color)]"
                />
              )}
            </div>

            {/* Track Information */}
            <p
              className="truncate text-sm font-semibold transition group-hover:text-[var(--accent-color)]"
              style={accentStyle}
            >
              {track.title}
            </p>

            <p className="mt-1 truncate text-xs text-zinc-500">
              {track.artist}
            </p>
          </button>
        ))}
      </div>

      {/* Empty State */}
      {tracks.length === 0 && (
        <div className="rounded-xl bg-white/[0.03] p-8 text-center">
          <Music2
            size={30}
            className="mx-auto mb-3"
            style={accentStyle}
          />

          <p className="text-sm text-zinc-500">
            No music found.
          </p>
        </div>
      )}
    </section>
  );
}
