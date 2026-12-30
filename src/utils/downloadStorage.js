
const DB_NAME = "warsa-music-downloads";
const DB_VERSION = 1;
const STORE_NAME = "downloads";

// Open IndexedDB
function openDatabase() {
  return new Promise((resolve, reject) => {
    if (!("indexedDB" in window)) {
      reject(new Error("Browser tidak mendukung IndexedDB."));
      return;
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = event.target.result;

      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, {
          keyPath: "id",
        });
      }
    };

    request.onsuccess = () => resolve(request.result);

    request.onerror = () => {
      reject(request.error || new Error("Gagal membuka database."));
    };
  });
}

// Save downloaded audio
export async function saveDownloadedTrack(track, blob) {
  if (!track?.id) {
    throw new Error("ID lagu tidak valid.");
  }

  if (!(blob instanceof Blob) || blob.size === 0) {
    throw new Error("File audio tidak valid atau kosong.");
  }

  const db = await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readwrite");
    const store = transaction.objectStore(STORE_NAME);

    const downloadData = {
      id: track.id,
      title: track.title || "Unknown Track",
      artist: track.artist || "Unknown Artist",
      album: track.album || "",
      cover: track.cover || "",
      src: track.src,
      blob,
      size: blob.size,
      mimeType: blob.type || "audio/mpeg",
      downloadedAt: Date.now(),
    };

    store.put(downloadData);

    transaction.oncomplete = () => {
      db.close();
      resolve(downloadData);
    };

    transaction.onerror = () => {
      db.close();
      reject(transaction.error || new Error("Gagal menyimpan lagu."));
    };

    transaction.onabort = () => {
      db.close();
      reject(transaction.error || new Error("Penyimpanan dibatalkan."));
    };
  });
}

// Get all downloaded songs
export async function getDownloadedTracks() {
  const db = await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readonly");
    const request = transaction.objectStore(STORE_NAME).getAll();

    request.onsuccess = () => {
      resolve(
        request.result.map(({ blob, ...metadata }) => metadata)
      );
    };

    request.onerror = () => {
      reject(request.error || new Error("Gagal membaca daftar download."));
    };

    transaction.oncomplete = () => db.close();
    transaction.onerror = () => db.close();
  });
}

// Get one downloaded song including its audio Blob
export async function getDownloadedTrack(id) {
  const db = await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readonly");
    const request = transaction.objectStore(STORE_NAME).get(id);

    request.onsuccess = () => {
      resolve(request.result || null);
    };

    request.onerror = () => {
      reject(request.error || new Error("Gagal membaca lagu."));
    };

    transaction.oncomplete = () => db.close();
    transaction.onerror = () => db.close();
  });
}

// Delete one downloaded song
export async function deleteDownloadedTrack(id) {
  const db = await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readwrite");

    transaction.objectStore(STORE_NAME).delete(id);

    transaction.oncomplete = () => {
      db.close();
      resolve(true);
    };

    transaction.onerror = () => {
      db.close();
      reject(transaction.error || new Error("Gagal menghapus lagu."));
    };

    transaction.onabort = () => {
      db.close();
      reject(transaction.error || new Error("Penghapusan dibatalkan."));
    };
  });
}

// Delete all downloaded songs
export async function clearDownloadedTracks() {
  const db = await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readwrite");

    transaction.objectStore(STORE_NAME).clear();

    transaction.oncomplete = () => {
      db.close();
      resolve(true);
    };

    transaction.onerror = () => {
      db.close();
      reject(transaction.error || new Error("Gagal menghapus semua download."));
    };

    transaction.onabort = () => {
      db.close();
      reject(transaction.error || new Error("Penghapusan dibatalkan."));
    };
  });
}

// Get browser storage information
export async function getBrowserStorage() {
  if (!navigator.storage?.estimate) {
    return {
      usage: 0,
      quota: 0,
      available: 0,
      supported: false,
    };
  }

  const estimate = await navigator.storage.estimate();

  const usage = estimate.usage || 0;
  const quota = estimate.quota || 0;

  return {
    usage,
    quota,
    available: Math.max(0, quota - usage),
    supported: true,
  };
}

// Request persistent browser storage
export async function requestPersistentStorage() {
  if (!navigator.storage?.persist) {
    return false;
  }

  return navigator.storage.persist();
}
