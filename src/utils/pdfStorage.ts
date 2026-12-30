import type { ProjectId } from '../types/portfolio';

const DB_NAME = 'digital_portfolio_pdfs_v1';
const DB_VERSION = 1;
const STORE_NAME = 'project_pdfs';

export interface StoredPdfRecord {
  projectId: ProjectId;
  name: string;
  size: number;
  updatedAt: string;
  blob: Blob;
}

function openPdfDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('Trình duyệt không hỗ trợ lưu trữ tệp cục bộ (IndexedDB).'));
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'projectId' });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () =>
      reject(request.error ?? new Error('Không thể mở kho lưu trữ PDF.'));
  });
}

export async function saveProjectPdf(projectId: ProjectId, file: File): Promise<StoredPdfRecord> {
  const db = await openPdfDb();
  const record: StoredPdfRecord = {
    projectId,
    name: file.name,
    size: file.size,
    updatedAt: new Date().toISOString().slice(0, 10),
    blob: new Blob([await file.arrayBuffer()], { type: 'application/pdf' }),
  };

  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(record);
    tx.oncomplete = () => {
      db.close();
      resolve(record);
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error ?? new Error('Không thể lưu tệp PDF trên trình duyệt.'));
    };
  });
}

export async function loadProjectPdf(projectId: ProjectId): Promise<StoredPdfRecord | null> {
  const db = await openPdfDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readonly');
    const req = tx.objectStore(STORE_NAME).get(projectId);
    req.onsuccess = () => {
      db.close();
      resolve((req.result as StoredPdfRecord | undefined) ?? null);
    };
    req.onerror = () => {
      db.close();
      reject(req.error ?? new Error('Không thể đọc tệp PDF đã lưu.'));
    };
  });
}

export async function deleteProjectPdf(projectId: ProjectId): Promise<void> {
  const db = await openPdfDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).delete(projectId);
    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error ?? new Error('Không thể xóa tệp PDF.'));
    };
  });
}

export async function clearAllProjectPdfs(): Promise<void> {
  try {
    const db = await openPdfDb();
    await new Promise<void>((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).clear();
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        resolve();
      };
    });
  } catch {
    // Ignore cleanup errors if IndexedDB is unavailable
  }
}
