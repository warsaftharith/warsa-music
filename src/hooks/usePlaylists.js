
import useLocalStorage from "./useLocalStorage";

export default function usePlaylists() {
  const [playlists, setPlaylists] = useLocalStorage(
    "warsa-playlists",
    []
  );

  // Create Playlist
  function createPlaylist(name) {
    const cleanName = name?.trim();

    if (!cleanName) return;

    const newPlaylist = {
      id: Date.now(),
      name: cleanName,
      trackIds: [],
    };

    setPlaylists((previous) => [
      ...previous,
      newPlaylist,
    ]);
  }

  // Rename Playlist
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

  // Delete Playlist
  function deletePlaylist(playlistId) {
    setPlaylists((previous) =>
      previous.filter(
        (playlist) => playlist.id !== playlistId
      )
    );
  }

  // Add Track to Playlist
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

  // Remove Track from Playlist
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

  // Return
  return {
    playlists,
    createPlaylist,
    renamePlaylist,
    deletePlaylist,
    addTrackToPlaylist,
    removeTrackFromPlaylist,
  };
}
