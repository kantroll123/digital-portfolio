import type {
  ChecklistItem,
  CraapSource,
  NavSection,
  PortfolioState,
  ProjectCategory,
  ProjectId,
  ProjectItem,
  ProjectStatusFilter,
} from '../types/portfolio';

export const VALID_PROJECT_IDS: ProjectId[] = [
  'bai-1',
  'bai-2',
  'bai-3',
  'bai-4',
  'bai-5',
  'bai-6',
  'giua-ki',
];

/**
 * Normalize Vietnamese text for diacritic-insensitive client-side search.
 */
export function normalizeVietnamese(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'd')
    .trim();
}

export function filterProjects(
  projects: ProjectItem[],
  options: {
    category: ProjectCategory;
    status: ProjectStatusFilter;
    query: string;
  }
): ProjectItem[] {
  const normalizedQuery = normalizeVietnamese(options.query);

  return projects.filter((project) => {
    if (options.category !== 'all' && project.category !== options.category) {
      return false;
    }
    if (options.status === 'completed' && !project.completed) {
      return false;
    }
    if (options.status === 'in-progress' && project.completed) {
      return false;
    }
    if (!normalizedQuery) {
      return true;
    }
    const haystack = normalizeVietnamese(
      [
        project.label,
        project.sectionRef,
        project.title,
        project.summary,
        project.skillLabel,
        project.categoryLabel,
        ...project.toolsUsed,
      ].join(' ')
    );
    return haystack.includes(normalizedQuery);
  });
}

export function calculateCompletionStats(
  projects: ProjectItem[],
  checklist: ChecklistItem[]
): {
  completedProjects: number;
  totalProjects: number;
  projectPercent: number;
  checkedItems: number;
  totalItems: number;
  checklistPercent: number;
} {
  const totalProjects = projects.length;
  const completedProjects = projects.filter((p) => p.completed).length;
  const projectPercent =
    totalProjects === 0 ? 0 : Math.round((completedProjects / totalProjects) * 100);

  const totalItems = checklist.length;
  const checkedItems = checklist.filter((c) => c.checked).length;
  const checklistPercent =
    totalItems === 0 ? 0 : Math.round((checkedItems / totalItems) * 100);

  return {
    completedProjects,
    totalProjects,
    projectPercent,
    checkedItems,
    totalItems,
    checklistPercent,
  };
}

export interface FileNameCheckResult {
  valid: boolean;
  score: number;
  maxScore: number;
  rules: { label: string; passed: boolean; hint: string }[];
}

/**
 * Validate academic file naming convention:
 * YYYY-MM-DD_MonHoc_TenNoiDung_v1.ext (no spaces, ASCII only, valid extension)
 */
export function validateAcademicFileName(rawName: string): FileNameCheckResult {
  const name = rawName.trim();
  const hasDatePrefix = /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])_/.test(name);
  const noSpaces = name.length > 0 && !/\s/.test(name);
  const asciiSafe = name.length > 0 && /^[A-Za-z0-9._-]+$/.test(name);
  const hasVersion = /_v\d+(\.[A-Za-z0-9]+)$/.test(name);
  const hasValidExt = /\.(pdf|docx|xlsx|pptx|png|jpg|md|txt|zip|csv)$/i.test(name);

  const rules = [
    {
      label: 'Tiền tố ngày theo chuẩn YYYY-MM-DD_',
      passed: hasDatePrefix,
      hint: 'Ví dụ: 2026-10-15_',
    },
    {
      label: 'Không chứa khoảng trắng',
      passed: noSpaces,
      hint: 'Dùng dấu gạch dưới (_) để phân tách nhóm thông tin.',
    },
    {
      label: 'Chỉ dùng ký tự không dấu (A-Z, 0-9, -, _)',
      passed: asciiSafe,
      hint: 'Tránh lỗi mã hóa khi đồng bộ đa nền tảng.',
    },
    {
      label: 'Có hậu tố phiên bản (_v1, _v2...)',
      passed: hasVersion,
      hint: 'Dễ dàng kiểm soát lịch sử chỉnh sửa.',
    },
    {
      label: 'Phần mở rộng tệp hợp lệ',
      passed: hasValidExt,
      hint: 'Hỗ trợ: .pdf, .docx, .xlsx, .pptx, .png, .jpg, .md...',
    },
  ];

  const score = rules.filter((r) => r.passed).length;
  return {
    valid: score === rules.length,
    score,
    maxScore: rules.length,
    rules,
  };
}

export function calculateCraapScore(source: CraapSource): number {
  return (
    source.currency +
    source.relevance +
    source.authority +
    source.accuracy +
    source.purpose
  );
}

export function sortCraapSources(
  sources: CraapSource[],
  sortBy: 'score' | 'currency' | 'authority'
): CraapSource[] {
  return [...sources].sort((a, b) => {
    if (sortBy === 'score') {
      return calculateCraapScore(b) - calculateCraapScore(a);
    }
    return b[sortBy] - a[sortBy];
  });
}

/**
 * Validate external evidence URL safely. Empty string is allowed (optional field).
 */
export function isSafeExternalUrl(rawUrl: string): boolean {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return true;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export const MAX_PDF_SIZE_BYTES = 25 * 1024 * 1024; // 25 MB

export function validatePdfFile(file: {
  name: string;
  type: string;
  size: number;
}): { ok: boolean; error?: string } {
  const isPdfType = file.type === 'application/pdf';
  const isPdfExt = file.name.toLowerCase().endsWith('.pdf');
  if (!isPdfType && !isPdfExt) {
    return { ok: false, error: 'Vui lòng chọn đúng tệp định dạng PDF (.pdf).' };
  }
  if (file.size <= 0) {
    return { ok: false, error: 'Tệp PDF trống hoặc không hợp lệ.' };
  }
  if (file.size > MAX_PDF_SIZE_BYTES) {
    return { ok: false, error: 'Dung lượng tệp vượt quá giới hạn 25 MB.' };
  }
  return { ok: true };
}

export function formatFileSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

const YOUTUBE_ID_REGEX = /^[A-Za-z0-9_-]{11}$/;

/**
 * Safely extract an 11-character YouTube video ID from common YouTube URL formats
 * (watch?v=, youtu.be/, shorts/, embed/, live/) or a bare 11-char ID.
 */
export function extractYouTubeVideoId(rawInput: string): string | null {
  const trimmed = rawInput.trim();
  if (!trimmed) return null;

  if (YOUTUBE_ID_REGEX.test(trimmed)) {
    return trimmed;
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return null;
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    return null;
  }

  const host = parsed.hostname.replace(/^www\./i, '').replace(/^m\./i, '').toLowerCase();

  if (host === 'youtu.be') {
    const id = parsed.pathname.split('/').filter(Boolean)[0] ?? '';
    return YOUTUBE_ID_REGEX.test(id) ? id : null;
  }

  if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
    if (parsed.pathname === '/watch') {
      const id = parsed.searchParams.get('v') ?? '';
      return YOUTUBE_ID_REGEX.test(id) ? id : null;
    }
    const parts = parsed.pathname.split('/').filter(Boolean);
    if (
      parts.length >= 2 &&
      (parts[0] === 'embed' || parts[0] === 'shorts' || parts[0] === 'live')
    ) {
      const id = parts[1];
      return YOUTUBE_ID_REGEX.test(id) ? id : null;
    }
  }

  return null;
}

export function buildYouTubeEmbedUrl(videoId: string): string {
  return `https://www.youtube-nocookie.com/embed/${videoId}?rel=0`;
}

export function parseHashRoute(hash: string): {
  section: NavSection;
  projectId: ProjectId | null;
} {
  const clean = hash.replace(/^#\/?/, '').replace(/\/+$/, '');
  if (!clean || clean === 'trang-chu') {
    return { section: 'home', projectId: null };
  }
  if (clean === 'gioi-thieu') {
    return { section: 'about', projectId: null };
  }
  if (clean === 'du-an') {
    return { section: 'projects', projectId: null };
  }
  if (clean.startsWith('du-an/')) {
    const candidate = clean.slice('du-an/'.length) as ProjectId;
    if (VALID_PROJECT_IDS.includes(candidate)) {
      return { section: 'projects', projectId: candidate };
    }
    return { section: 'projects', projectId: null };
  }
  if (clean === 'tong-ket') {
    return { section: 'summary', projectId: null };
  }
  return { section: 'home', projectId: null };
}

export function buildHashRoute(section: NavSection, projectId?: ProjectId | null): string {
  if (section === 'home') return '#/trang-chu';
  if (section === 'about') return '#/gioi-thieu';
  if (section === 'summary') return '#/tong-ket';
  if (projectId) return `#/du-an/${projectId}`;
  return '#/du-an';
}

export function getInitials(fullName: string): string {
  const words = fullName
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (words.length === 0) return 'HS';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[words.length - 1][0]).toUpperCase();
}

export function validateImportedState(raw: unknown): PortfolioState | null {
  if (!raw || typeof raw !== 'object') return null;
  const candidate = raw as Partial<PortfolioState>;
  if (
    !candidate.profile ||
    typeof candidate.profile.fullName !== 'string' ||
    !Array.isArray(candidate.projects) ||
    (candidate.projects.length !== 6 && candidate.projects.length !== 7) ||
    !Array.isArray(candidate.kanbanTasks) ||
    !Array.isArray(candidate.principles) ||
    !candidate.reflection ||
    !Array.isArray(candidate.checklist)
  ) {
    return null;
  }
  return candidate as PortfolioState;
}
