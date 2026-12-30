
import useLocalStorage from "./useLocalStorage";

export default function usePlaylists() {
  const [playlists, setPlaylists] = useLocalStorage(
    "warsa-playlists",
    []
  );

  function createPlaylist(name, cover = "") {
    const cleanName = name?.trim();

    if (!cleanName) return;

    const newPlaylist = {
      id: Date.now(),
      name: cleanName,
      cover: cover || "",
      trackIds: [],
    };

    setPlaylists((previous) => [
      ...previous,
      newPlaylist,
    ]);
  }

  function renamePlaylist(playlistId, newName) {
    const cleanName = newName?.trim();

    if (!cleanName) return;

    setPlaylists((previous) =>
      previous.map((playlist) =>
        playlist.id === playlistId
          ? { ...playlist, name: cleanName }
          : playlist
      )
    );
  }

  function deletePlaylist(playlistId) {
    setPlaylists((previous) =>
      previous.filter(
        (playlist) => playlist.id !== playlistId
      )
    );
  }

  function addTrackToPlaylist(playlistId, trackId) {
    setPlaylists((previous) =>
      previous.map((playlist) => {
        if (playlist.id !== playlistId) return playlist;

        if (playlist.trackIds.includes(trackId)) {
          return playlist;
        }

        return {
          ...playlist,
          trackIds: [...playlist.trackIds, trackId],
        };
      })
    );
  }

  function removeTrackFromPlaylist(playlistId, trackId) {
    setPlaylists((previous) =>
      previous.map((playlist) =>
        playlist.id === playlistId
          ? {
              ...playlist,
              trackIds: playlist.trackIds.filter(
                (id) => id !== trackId
              ),
            }
          : playlist
      )
    );
  }

  // Replace all playlists (Restore)
  function replacePlaylists(newPlaylists) {
    if (!Array.isArray(newPlaylists)) return;

    setPlaylists(newPlaylists);
  }

  // Reset playlists
  function resetPlaylists() {
    setPlaylists([]);
  }

  return {
    playlists,
    createPlaylist,
    renamePlaylist,
    deletePlaylist,
    addTrackToPlaylist,
    removeTrackFromPlaylist,
    replacePlaylists,
    resetPlaylists,
  };
}
