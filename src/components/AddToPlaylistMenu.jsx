
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import { createPortal } from "react-dom";

import {
  MoreHorizontal,
  ListMusic,
  Check,
} from "lucide-react";

export default function AddToPlaylistMenu({
  track,
  playlists = [],
  onAddTrackToPlaylist,
  onCreatePlaylist,
}) {
  const [isOpen, setIsOpen] = useState(false);

  const buttonRef = useRef(null);
  const menuRef = useRef(null);

  const [position, setPosition] = useState({
    top: 0,
    left: 0,
    maxHeight: 360,
    ready: false,
  });

  const accentStyle = {
    color: "var(--accent-color)",
  };

  const closeMenu = useCallback(() => {
    setIsOpen(false);
  }, []);

  // Hitung posisi dropdown berdasarkan posisi tombol dan viewport.
  const updatePosition = useCallback(() => {
    const button = buttonRef.current;
    const menu = menuRef.current;

    if (!button || !menu) return;

    const rect = button.getBoundingClientRect();

    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    const margin = 12;
    const gap = 8;
    const menuWidth = 224;

    const availableBelow =
      viewportHeight - rect.bottom - gap - margin;

    const availableAbove =
      rect.top - gap - margin;

    // Tentukan arah vertikal.
    const openBelow =
      availableBelow >= 180 ||
      availableBelow >= availableAbove;

    const availableHeight = openBelow
      ? availableBelow
      : availableAbove;

    const maxHeight = Math.max(
      140,
      Math.min(360, availableHeight)
    );

    // Tentukan arah horizontal.
    let left = rect.right - menuWidth;

    if (left < margin) {
      left = rect.left;
    }

    left = Math.max(
      margin,
      Math.min(left, viewportWidth - menuWidth - margin)
    );

    // Ukuran menu setelah dirender.
    const menuHeight = Math.min(
      menu.scrollHeight,
      maxHeight
    );

    let top;

    if (openBelow) {
      top = rect.bottom + gap;
    } else {
      top = rect.top - menuHeight - gap;
    }

    // Pastikan menu tidak keluar dari viewport.
    top = Math.max(
      margin,
      Math.min(top, viewportHeight - menuHeight - margin)
    );

    setPosition({
      top,
      left,
      maxHeight,
      ready: true,
    });
  }, []);

  // Hitung posisi setelah dropdown masuk ke DOM.
  useLayoutEffect(() => {
    if (!isOpen) return;

    updatePosition();
  }, [isOpen, updatePosition, playlists.length]);

  // Tutup menu ketika klik di luar, Escape, atau halaman di-scroll.
  useEffect(() => {
    if (!isOpen) return;

    function handlePointerDown(event) {
      const target = event.target;

      if (
        buttonRef.current?.contains(target) ||
        menuRef.current?.contains(target)
      ) {
        return;
      }

      closeMenu();
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        closeMenu();
      }
    }

    function handleScroll(event) {
      // Jangan tutup ketika pengguna sedang scroll daftar playlist.
      if (menuRef.current?.contains(event.target)) {
        return;
      }

      closeMenu();
    }

    document.addEventListener(
      "pointerdown",
      handlePointerDown
    );

    document.addEventListener(
      "keydown",
      handleKeyDown
    );

    window.addEventListener("scroll", handleScroll, true);

    window.addEventListener("resize", closeMenu);

    return () => {
      document.removeEventListener(
        "pointerdown",
        handlePointerDown
      );

      document.removeEventListener(
        "keydown",
        handleKeyDown
      );

      window.removeEventListener(
        "scroll",
        handleScroll,
        true
      );

      window.removeEventListener("resize", closeMenu);
    };
  }, [isOpen, closeMenu]);

  function handleAdd(playlist) {
    if (playlist.trackIds?.includes(track.id)) return;

    onAddTrackToPlaylist?.(playlist.id, track.id);

    closeMenu();
  }

  function handleCreatePlaylist() {
    closeMenu();

    onCreatePlaylist?.();
  }

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setIsOpen((current) => !current)}
        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-black/60 text-zinc-300 transition hover:bg-white/15"
        style={isOpen ? accentStyle : undefined}
        aria-label={`More options for ${track.title}`}
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        <MoreHorizontal size={20} />
      </button>

      {isOpen &&
        createPortal(
          <div
            ref={menuRef}
            className="fixed z-[9999] flex w-56 flex-col overflow-hidden rounded-xl border border-white/10 bg-[#181818] p-2 shadow-2xl"
            style={{
              top: position.top,
              left: position.left,
              maxHeight: position.maxHeight,
              visibility: position.ready
                ? "visible"
                : "hidden",
            }}
          >
            {/* Header */}
            <div className="flex shrink-0 items-center gap-2 border-b border-white/[0.07] px-3 py-2">
              <ListMusic size={16} style={accentStyle} />

              <span
                className="text-xs font-semibold"
                style={accentStyle}
              >
                Add to Playlist
              </span>
            </div>

            {/* Playlist List */}
            <div
              className="min-h-0 flex-1 overflow-y-auto overscroll-contain py-1"
              style={{
                maxHeight: Math.max(
                  80,
                  position.maxHeight - 100
                ),
              }}
            >
              {playlists.length > 0 ? (
                playlists.map((playlist) => {
                  const alreadyAdded =
                    playlist.trackIds?.includes(track.id);

                  return (
                    <button
                      key={playlist.id}
                      type="button"
                      disabled={alreadyAdded}
                      onClick={() => handleAdd(playlist)}
                      className="flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left text-xs text-zinc-300 transition hover:bg-white/[0.07] disabled:cursor-default disabled:text-zinc-600"
                      style={
                        alreadyAdded ? undefined : accentStyle
                      }
                    >
                      <span className="truncate">
                        {playlist.name}
                      </span>

                      {alreadyAdded && (
                        <Check
                          size={15}
                          className="shrink-0"
                          style={accentStyle}
                        />
                      )}
                    </button>
                  );
                })
              ) : (
                <p className="px-3 py-3 text-xs text-zinc-500">
                  Belum ada playlist.
                </p>
              )}
            </div>

            {/* Create Playlist */}
            <div className="shrink-0 border-t border-white/[0.07] pt-1">
              <button
                type="button"
                onClick={handleCreatePlaylist}
                className="w-full rounded-lg px-3 py-2.5 text-left text-xs font-medium transition hover:bg-white/[0.07]"
                style={accentStyle}
              >
                + Create New Playlist
              </button>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
