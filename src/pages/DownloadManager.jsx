
import {
  Download,
  Trash2,
  HardDrive,
  Music2,
  AlertTriangle,
  RefreshCw,
} from "lucide-react";

import { formatFileSize } from "../utils/downloadTrack";

export default function DownloadManager({
  downloads = [],
  storage,
  totalDownloadSize = 0,
  isLoading = false,
  onDelete,
  onDeleteAll,
  onRefresh,
}) {
  const [showDeleteConfirmation, setShowDeleteConfirmation] =
    React.useState(false);

  const [deletingId, setDeletingId] = React.useState(null);

  const storagePercentage =
    storage?.quota > 0
      ? Math.min(
          100,
          (storage.usage / storage.quota) * 100
        )
      : 0;

  async function handleDelete(id) {
    setDeletingId(id);

    await onDelete?.(id);

    setDeletingId(null);
  }

  async function handleDeleteAll() {
    await onDeleteAll?.();
    setShowDeleteConfirmation(false);
  }

  return (
    <div className="mx-auto max-w-6xl space-y-8 pb-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/[0.08]">
            <Download size={24} />
          </div>

          <h1 className="text-2xl font-bold">
            Download Manager
          </h1>

          <p className="mt-1 text-sm text-zinc-500">
            Manage your offline music and browser storage.
          </p>
        </div>

        <button
          onClick={onRefresh}
          className="flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2.5 text-sm text-zinc-300 transition hover:bg-white/[0.06]"
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5">
          <div className="mb-4 flex items-center gap-3 text-zinc-400">
            <Download size={19} />
            <span className="text-sm">Downloaded Songs</span>
          </div>

          <p className="text-3xl font-bold">
            {downloads.length}
          </p>

          <p className="mt-1 text-xs text-zinc-500">
            Available offline
          </p>
        </div>

        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5">
          <div className="mb-4 flex items-center gap-3 text-zinc-400">
            <Music2 size={19} />
            <span className="text-sm">Download Size</span>
          </div>

          <p className="text-3xl font-bold">
            {formatFileSize(totalDownloadSize)}
          </p>

          <p className="mt-1 text-xs text-zinc-500">
            Total audio files
          </p>
        </div>

        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5">
          <div className="mb-4 flex items-center gap-3 text-zinc-400">
            <HardDrive size={19} />
            <span className="text-sm">Browser Storage</span>
          </div>

          <p className="text-3xl font-bold">
            {storage?.supported
              ? formatFileSize(storage.usage)
              : "Unavailable"}
          </p>

          <p className="mt-1 text-xs text-zinc-500">
            Used by this website
          </p>
        </div>
      </div>

      {/* Browser Storage */}
      <section className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5">
        <div className="mb-4 flex items-center justify-between gap-4">
          <div>
            <h2 className="font-semibold">
              Browser Storage Usage
            </h2>

            <p className="mt-1 text-xs text-zinc-500">
              Storage used by Warsa Music and other website data.
            </p>
          </div>

          {storage?.supported && (
            <span className="text-xs text-zinc-400">
              {storagePercentage.toFixed(1)}%
            </span>
          )}
        </div>

        {storage?.supported ? (
          <>
            <div className="h-2 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-white transition-all"
                style={{ width: `${storagePercentage}%` }}
              />
            </div>

            <div className="mt-3 flex flex-wrap justify-between gap-2 text-xs text-zinc-500">
              <span>
                Used: {formatFileSize(storage.usage)}
              </span>

              <span>
                Quota: {formatFileSize(storage.quota)}
              </span>
            </div>
          </>
        ) : (
          <p className="text-sm text-zinc-500">
            Your browser does not support storage estimation.
          </p>
        )}

        <p className="mt-4 text-xs leading-relaxed text-zinc-600">
          Browser storage usage includes other data saved by this
          website. Deleting downloaded songs will free their
          associated storage.
        </p>
      </section>

      {/* Download List */}
      <section>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold">
              Downloaded Music
            </h2>

            <p className="mt-1 text-xs text-zinc-500">
              {downloads.length} songs stored on this device.
            </p>
          </div>

          {downloads.length > 0 && (
            <button
              onClick={() => setShowDeleteConfirmation(true)}
              className="flex items-center gap-2 rounded-xl border border-red-500/20 bg-red-500/[0.06] px-4 py-2.5 text-xs font-medium text-red-400 transition hover:bg-red-500/[0.12]"
            >
              <Trash2 size={15} />
              Delete All
            </button>
          )}
        </div>

        {isLoading ? (
          <div className="py-16 text-center text-sm text-zinc-500">
            Loading downloads...
          </div>
        ) : downloads.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-white/10 px-5 py-16 text-center">
            <Download
              size={34}
              className="mx-auto mb-4 text-zinc-600"
            />

            <h3 className="font-semibold">
              No downloaded music
            </h3>

            <p className="mt-2 text-sm text-zinc-500">
              Songs you download will appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {downloads.map((track) => (
              <div
                key={track.id}
                className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.025] p-3"
              >
                <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-white/[0.06]">
                  {track.cover ? (
                    <img
                      src={track.cover}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-zinc-500">
                      <Music2 size={20} />
                    </div>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">
                    {track.title}
                  </p>

                  <p className="mt-1 truncate text-xs text-zinc-500">
                    {track.artist}
                  </p>

                  <p className="mt-1 text-[11px] text-zinc-600">
                    {formatFileSize(track.size)}
                  </p>
                </div>

                <button
                  onClick={() => handleDelete(track.id)}
                  disabled={deletingId === track.id}
                  aria-label={`Delete ${track.title}`}
                  className="rounded-lg p-2.5 text-zinc-500 transition hover:bg-red-500/10 hover:text-red-400 disabled:opacity-40"
                >
                  <Trash2 size={17} />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Delete All Confirmation */}
      {showDeleteConfirmation && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-[#181818] p-6 shadow-2xl">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/10 text-red-400">
              <AlertTriangle size={23} />
            </div>

            <h3 className="text-lg font-semibold">
              Delete all downloads?
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-zinc-500">
              All {downloads.length} downloaded songs will be
              permanently removed from this device.
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setShowDeleteConfirmation(false)}
                className="rounded-xl px-4 py-2.5 text-sm text-zinc-400 hover:bg-white/[0.06]"
              >
                Cancel
              </button>

              <button
                onClick={handleDeleteAll}
                className="rounded-xl bg-red-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-600"
              >
                Delete All
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// React import
import React from "react";
