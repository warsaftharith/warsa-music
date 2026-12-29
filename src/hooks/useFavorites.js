
import useLocalStorage from "./useLocalStorage";

export default function useFavorites() {
  const [favorites, setFavorites] = useLocalStorage(
    "warsa-favorites",
    []
  );

  function toggleFavorite(trackId) {
    if (trackId == null) return;

    setFavorites((previous) =>
      previous.includes(trackId)
        ? previous.filter((id) => id !== trackId)
        : [...previous, trackId]
    );
  }

  function isFavorite(trackId) {
    return favorites.includes(trackId);
  }

  // Replace all favorites (Restore)
  function replaceFavorites(newFavorites) {
    if (!Array.isArray(newFavorites)) return;

    setFavorites(newFavorites);
  }

  // Reset favorites
  function resetFavorites() {
    setFavorites([]);
  }

  return {
    favorites,
    toggleFavorite,
    isFavorite,
    replaceFavorites,
    resetFavorites,
  };
}
