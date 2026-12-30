
import { Music2, Play } from "lucide-react";
import InstallPWA from "../components/InstallPWA";
import DownloadCompleteIcon from "../components/download-icons/DownloadCompleteIcon";
import AddToPlaylistMenu from "../components/AddToPlaylistMenu";

export default function Library({
  tracks = [],
  onPlay,
  playlists = [],
  onAddTrackToPlaylist,
  onCreatePlaylist,
}) {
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
          Your downloaded music library.
        </p>

        <div className="mt-4 flex items-center gap-2 text-xs text-zinc-500">
          <span className="text-emerald-400">
            <DownloadCompleteIcon size={16} />
          </span>
          <span>{tracks.length} downloaded tracks</span>
        </div>
      </div>

      {/* Empty State */}
      {tracks.length === 0 ? (
        <div className="rounded-xl bg-white/[0.03] px-5 py-12 text-center">
          <Music2
            size={36}
            className="mx-auto mb-4 text-zinc-500"
          />

          <p className="text-sm font-semibold text-zinc-300">
            Your library is empty.
          </p>

          <p className="mx-auto mt-2 max-w-xs text-xs leading-relaxed text-zinc-500">
            Download your favorite songs to listen offline
            and find them here in your collection.
          </p>

          <div className="mt-6 flex justify-center">
            <InstallPWA />
          </div>
        </div>
      ) : (
        /* Downloaded Track Collection */
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
          {tracks.map((track) => (
            <div
              key={track.id}
              className="group relative min-w-0 rounded-xl border border-white/[0.05] bg-[#19191f] p-3 transition-colors hover:bg-[#25252e] sm:rounded-2xl sm:p-4"
            >
              {/* Cover */}
              <div className="relative mb-3 aspect-square w-full overflow-hidden rounded-lg bg-white/[0.04] sm:rounded-xl">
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

                {/* Download Complete Indicator */}
                <span className="absolute left-2 top-2 flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-black/70 text-emerald-400">
                  <DownloadCompleteIcon size={19} />
                </span>

                {/* Play Button */}
                <button
                  type="button"
                  onClick={() => onPlay?.(track)}
                  aria-label={`Play ${track.title}`}
                  className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white text-black opacity-100 transition-colors duration-200 hover:bg-zinc-300 md:opacity-0 md:group-hover:opacity-100"
                >
                  <Play size={18} fill="currentColor" />
                </button>
              </div>

              {/* Add to Playlist Menu */}
              <div className="absolute right-5 top-5 z-10">
                <AddToPlaylistMenu
                  track={track}
                  playlists={playlists}
                  onAddTrackToPlaylist={onAddTrackToPlaylist}
                  onCreatePlaylist={onCreatePlaylist}
                />
              </div>

              {/* Track Information */}
              <button
                type="button"
                onClick={() => onPlay?.(track)}
                className="block w-full min-w-0 text-left"
              >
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
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
