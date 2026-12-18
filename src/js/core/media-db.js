/**
 * IndexedDB Media Store (`vinod_portfolio_media_v1`)
 * Stores uploaded profile photographs, project screenshots, and CV files locally
 * without hitting the ~5 MB localStorage quota limit.
 * Media references look like `idb://media_<id>`.
 */

const DB_NAME = 'vinod_portfolio_media_v1';
const STORE_NAME = 'assets';
const DB_VERSION = 1;

const objectUrlCache = new Map();

function openDatabase() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB is unavailable in this browser.'));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error || new Error('Failed to open IndexedDB'));
  });
}

export function isIdbRef(value) {
  return typeof value === 'string' && value.startsWith('idb://');
}

export async function saveLocalMedia(file, prefix = 'img') {
  const id = `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const db = await openDatabase();
  const arrayBuffer = await file.arrayBuffer();
  const blob = new Blob([arrayBuffer], { type: file.type || 'application/octet-stream' });

  await new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put({
      id,
      name: file.name,
      type: file.type,
      size: file.size,
      blob,
      createdAt: Date.now(),
    });
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });

  const url = URL.createObjectURL(blob);
  const ref = `idb://${id}`;
  objectUrlCache.set(ref, url);
  return { ref, url, name: file.name, type: file.type, size: file.size };
}

export async function getLocalMediaRecord(ref) {
  if (!isIdbRef(ref)) return null;
  const id = ref.slice('idb://'.length);
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readonly');
    const req = tx.objectStore(STORE_NAME).get(id);
    req.onsuccess = () => resolve(req.result || null);
    req.onerror = () => reject(req.error);
  });
}

export async function resolveMediaUrl(value) {
  if (!value) return '';
  if (!isIdbRef(value)) return value;
  if (objectUrlCache.has(value)) return objectUrlCache.get(value);
  try {
    const record = await getLocalMediaRecord(value);
    if (!record?.blob) return '';
    const url = URL.createObjectURL(record.blob);
    objectUrlCache.set(value, url);
    return url;
  } catch {
    return '';
  }
}

export async function clearAllLocalMedia() {
  try {
    const db = await openDatabase();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    for (const url of objectUrlCache.values()) {
      URL.revokeObjectURL(url);
    }
    objectUrlCache.clear();
  } catch {
    // Ignore cleanup failures in restricted contexts
  }
}

/**
 * Resolves all `idb://` references inside an element tree's `[data-media-src]` or `img[src]`
 */
export async function hydrateMediaElements(root = document) {
  const targets = root.querySelectorAll('[data-media-src]');
  await Promise.all(
    Array.from(targets).map(async (el) => {
      const ref = el.getAttribute('data-media-src');
      const resolved = await resolveMediaUrl(ref);
      if (resolved) {
        if (el.tagName === 'IMG') {
          el.src = resolved;
        } else {
          el.style.backgroundImage = `url("${resolved}")`;
        }
      }
    }),
  );
}
