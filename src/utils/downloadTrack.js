
import { saveDownloadedTrack } from "./downloadStorage";

// Resolve audio URL
function resolveTrackUrl(src) {
  if (!src) {
    throw new Error("URL lagu tidak ditemukan.");
  }

  if (/^https?:\/\//i.test(src)) {
    return src;
  }

  const baseUrl = new URL(
    import.meta.env.BASE_URL,
    window.location.origin
  );

  return new URL(src, baseUrl).href;
}

// Download one track with real-time progress
export async function downloadTrack(track, onProgress) {
  if (!track?.id || !track?.src) {
    throw new Error("Data lagu tidak lengkap.");
  }

  const audioUrl = resolveTrackUrl(track.src);

  let response;

  try {
    response = await fetch(audioUrl, {
      cache: "no-store",
    });
  } catch (error) {
    if (!navigator.onLine) {
      throw new Error("Tidak ada koneksi internet.");
    }

    throw new Error(
      "Gagal mengakses file lagu. Periksa koneksi atau akses server."
    );
  }

  if (!response.ok) {
    throw new Error(
      `Gagal mengunduh lagu. HTTP ${response.status}.`
    );
  }

  const contentType =
    response.headers.get("content-type") || "";

  if (
    contentType.includes("text/html") ||
    contentType.includes("application/json")
  ) {
    throw new Error(
      "Alamat tersebut tidak menghasilkan file audio."
    );
  }

  if (!response.body) {
    throw new Error(
      "Browser tidak mendukung pembacaan file secara bertahap."
    );
  }

  const rawLength = response.headers.get("content-length");

  const contentLength =
    rawLength && Number(rawLength) > 0
      ? Number(rawLength)
      : null;

  const reader = response.body.getReader();
  const chunks = [];

  let receivedLength = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();

      if (done) break;

      chunks.push(value);
      receivedLength += value.byteLength;

      const percent = contentLength
        ? Math.min(
            99,
            (receivedLength / contentLength) * 100
          )
        : null;

      onProgress?.({
        loaded: receivedLength,
        total: contentLength,
        percent,
      });
    }
  } catch (error) {
    reader.cancel().catch(() => {});
    throw error;
  }

  if (contentLength && receivedLength !== contentLength) {
    throw new Error(
      "Ukuran file yang diterima tidak sesuai. Download dibatalkan."
    );
  }

  const blob = new Blob(chunks, {
    type: contentType || "audio/mpeg",
  });

  if (!blob.size) {
    throw new Error("File audio kosong.");
  }

  // Notify that the audio has been received
  onProgress?.({
    loaded: blob.size,
    total: contentLength,
    percent: contentLength ? 99 : null,
    saving: true,
  });

  // Save actual audio file to IndexedDB
  const savedTrack = await saveDownloadedTrack(
    {
      ...track,
      src: audioUrl,
    },
    blob
  );

  // Only report 100% after IndexedDB save succeeds
  onProgress?.({
    loaded: blob.size,
    total: blob.size,
    percent: 100,
    saving: false,
  });

  return {
    success: true,
    track: savedTrack,
    size: blob.size,
  };
}

// Format file size
export function formatFileSize(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) {
    return "0 B";
  }

  const units = ["B", "KB", "MB", "GB"];

  const index = Math.min(
    Math.floor(Math.log(bytes) / Math.log(1024)),
    units.length - 1
  );

  const size = bytes / Math.pow(1024, index);

  return `${size.toFixed(index === 0 ? 0 : 2)} ${units[index]}`;
}
