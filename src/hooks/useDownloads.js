
import { useCallback, useEffect, useState } from "react";

import {
  getDownloadedTracks,
  deleteDownloadedTrack,
  clearDownloadedTracks,
  getBrowserStorage,
} from "../utils/downloadStorage";

import { downloadTrack } from "../utils/downloadTrack";

export default function useDownloads() {
  const [downloads, setDownloads] = useState([]);

  const [storage, setStorage] = useState({
    usage: 0,
    quota: 0,
    available: 0,
    supported: false,
  });

  const [isLoading, setIsLoading] = useState(true);
  const [downloadingIds, setDownloadingIds] = useState([]);
  const [downloadProgress, setDownloadProgress] = useState({});
  const [error, setError] = useState("");

  // Total downloaded file size
  const totalDownloadSize = downloads.reduce(
    (total, track) => total + (track.size || 0),
    0
  );

  // Refresh download list
  const refreshDownloads = useCallback(async () => {
    try {
      const [downloadedTracks, storageInfo] =
        await Promise.all([
          getDownloadedTracks(),
          getBrowserStorage(),
        ]);

      setDownloads(downloadedTracks);
      setStorage(storageInfo);
      setError("");
    } catch (err) {
      console.error("Refresh downloads error:", err);
      setError(err.message || "Gagal membaca data download.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Initial loading
  useEffect(() => {
    refreshDownloads();
  }, [refreshDownloads]);

  // Check whether a track is downloaded
  const isDownloaded = useCallback(
    (trackId) =>
      downloads.some((track) => track.id === trackId),
    [downloads]
  );

  // Check whether a track is downloading
  const isDownloading = useCallback(
    (trackId) => downloadingIds.includes(trackId),
    [downloadingIds]
  );

  // Get download progress
  const getDownloadProgress = useCallback(
    (trackId) => downloadProgress[trackId] || null,
    [downloadProgress]
  );

  // Download track
  const download = useCallback(
    async (track) => {
      if (!track?.id) return false;

      if (
        downloads.some((item) => item.id === track.id) ||
        downloadingIds.includes(track.id)
      ) {
        return false;
      }

      setDownloadingIds((previous) => [
        ...previous,
        track.id,
      ]);

      setDownloadProgress((previous) => ({
        ...previous,
        [track.id]: {
          loaded: 0,
          total: null,
          percent: 0,
        },
      }));

      setError("");

      try {
        await downloadTrack(track, (progress) => {
          setDownloadProgress((previous) => ({
            ...previous,
            [track.id]: progress,
          }));
        });

        await refreshDownloads();

        return true;
      } catch (err) {
        console.error("Download error:", err);
        setError(err.message || "Gagal mengunduh lagu.");

        return false;
      } finally {
        setDownloadingIds((previous) =>
          previous.filter((id) => id !== track.id)
        );

        setDownloadProgress((previous) => {
          const updated = { ...previous };
          delete updated[track.id];
          return updated;
        });
      }
    },
    [downloads, downloadingIds, refreshDownloads]
  );

  // Delete one downloaded track
  const removeDownload = useCallback(
    async (trackId) => {
      try {
        await deleteDownloadedTrack(trackId);
        await refreshDownloads();

        return true;
      } catch (err) {
        console.error("Delete download error:", err);
        setError(err.message || "Gagal menghapus download.");

        return false;
      }
    },
    [refreshDownloads]
  );

  // Delete all downloaded tracks
  const removeAllDownloads = useCallback(async () => {
    try {
      await clearDownloadedTracks();
      await refreshDownloads();

      return true;
    } catch (err) {
      console.error("Clear downloads error:", err);
      setError(err.message || "Gagal menghapus semua download.");

      return false;
    }
  }, [refreshDownloads]);

  return {
    downloads,
    storage,
    totalDownloadSize,
    isLoading,
    downloadingIds,
    downloadProgress,
    getDownloadProgress,
    error,
    download,
    isDownloaded,
    isDownloading,
    removeDownload,
    removeAllDownloads,
    refreshDownloads,
  };
}
