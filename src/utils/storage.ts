import { SEED_PORTFOLIO_STATE } from '../data/seedPortfolio';
import type { PortfolioState } from '../types/portfolio';
import { validateImportedState } from './portfolioLogic';

export const STORAGE_KEY = 'portfolio_so_cnsai_v2_final';

export function loadPortfolioState(): PortfolioState {
  if (typeof window === 'undefined') {
    return SEED_PORTFOLIO_STATE;
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return SEED_PORTFOLIO_STATE;
    const parsed = JSON.parse(raw);
    const valid = validateImportedState(parsed);
    if (!valid) return SEED_PORTFOLIO_STATE;
    const existingIds = new Set(valid.projects.map((p) => p.id));
    const missingProjects = SEED_PORTFOLIO_STATE.projects.filter(
      (p) => !existingIds.has(p.id)
    );
    if (missingProjects.length === 0) {
      return valid;
    }
    return {
      ...valid,
      projects: [...valid.projects, ...missingProjects],
    };
  } catch {
    return SEED_PORTFOLIO_STATE;
  }
}

export function savePortfolioState(state: PortfolioState): boolean {
  if (typeof window === 'undefined') {
    return false;
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function clearPortfolioState(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage removal errors
  }
}

export function exportPortfolioJson(state: PortfolioState): void {
  const blob = new Blob([JSON.stringify(state, null, 2)], {
    type: 'application/json;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const safeId = state.profile.studentId.replace(/[^A-Za-z0-9_-]/g, '') || 'portfolio';
  const dateStamp = new Date().toISOString().slice(0, 10);
  link.href = url;
  link.download = `${dateStamp}_Portfolio_${safeId}_v1.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Resize an uploaded image file to keep localStorage usage small and fast.
 */
export function readAndResizeImage(
  file: File,
  maxWidth = 960,
  quality = 0.82
): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      reject(new Error('Vui lòng chọn tệp hình ảnh (.png, .jpg, .webp).'));
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Không thể đọc tệp ảnh đã chọn.'));
    reader.onload = () => {
      const dataUrl = reader.result as string;
      const img = new Image();
      img.onerror = () => reject(new Error('Tệp hình ảnh không hợp lệ.'));
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const targetW = Math.max(1, Math.round(img.width * scale));
        const targetH = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(dataUrl);
          return;
        }
        ctx.drawImage(img, 0, 0, targetW, targetH);
        try {
          resolve(canvas.toDataURL('image/jpeg', quality));
        } catch {
          resolve(dataUrl);
        }
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  });
}
