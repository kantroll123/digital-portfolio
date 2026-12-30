import type { ProjectId } from '../types/portfolio';

export interface ChapterTheme {
  text: string;
  softBg: string;
  border: string;
  bar: string;
  badgeBg: string;
  tintCard: string;
  hoverBorder: string;
}

export const CHAPTER_THEMES: Record<ProjectId, ChapterTheme> = {
  'bai-1': {
    text: 'text-[#1d4ed8]',
    softBg: 'bg-[#dbeafe]',
    border: 'border-[#93c5fd]',
    bar: 'bg-gradient-to-r from-[#1d4ed8] to-[#3b82f6]',
    badgeBg: 'bg-[#1d4ed8] text-white',
    tintCard: 'bg-gradient-to-br from-white via-[#f5f9ff] to-[#e0edff]',
    hoverBorder: 'hover:border-[#3b82f6]',
  },
  'bai-2': {
    text: 'text-[#0e7490]',
    softBg: 'bg-[#cffafe]',
    border: 'border-[#67e8f9]',
    bar: 'bg-gradient-to-r from-[#0284c7] to-[#06b6d4]',
    badgeBg: 'bg-[#0e7490] text-white',
    tintCard: 'bg-gradient-to-br from-white via-[#f2fdff] to-[#daf7fe]',
    hoverBorder: 'hover:border-[#06b6d4]',
  },
  'bai-3': {
    text: 'text-[#5b21b6]',
    softBg: 'bg-[#ede9fe]',
    border: 'border-[#c4b5fd]',
    bar: 'bg-gradient-to-r from-[#4f46e5] to-[#7c3aed]',
    badgeBg: 'bg-[#5b21b6] text-white',
    tintCard: 'bg-gradient-to-br from-white via-[#f7f4ff] to-[#ebe5ff]',
    hoverBorder: 'hover:border-[#7c3aed]',
  },
  'bai-4': {
    text: 'text-[#047857]',
    softBg: 'bg-[#d1fae5]',
    border: 'border-[#6ee7b7]',
    bar: 'bg-gradient-to-r from-[#059669] to-[#10b981]',
    badgeBg: 'bg-[#047857] text-white',
    tintCard: 'bg-gradient-to-br from-white via-[#f1fdf8] to-[#dcfce9]',
    hoverBorder: 'hover:border-[#10b981]',
  },
  'bai-5': {
    text: 'text-[#be123c]',
    softBg: 'bg-[#ffe4e6]',
    border: 'border-[#fda4af]',
    bar: 'bg-gradient-to-r from-[#e11d48] to-[#fb7185]',
    badgeBg: 'bg-[#be123c] text-white',
    tintCard: 'bg-gradient-to-br from-white via-[#fff5f7] to-[#ffe4ea]',
    hoverBorder: 'hover:border-[#f43f5e]',
  },
  'bai-6': {
    text: 'text-[#b45309]',
    softBg: 'bg-[#fef3c7]',
    border: 'border-[#fcd34d]',
    bar: 'bg-gradient-to-r from-[#d97706] to-[#f59e0b]',
    badgeBg: 'bg-[#b45309] text-white',
    tintCard: 'bg-gradient-to-br from-white via-[#fffbf0] to-[#fef0c7]',
    hoverBorder: 'hover:border-[#f59e0b]',
  },
  'giua-ki': {
    text: 'text-[#dc2626]',
    softBg: 'bg-[#fee2e2]',
    border: 'border-[#fca5a5]',
    bar: 'bg-gradient-to-r from-[#dc2626] via-[#e11d48] to-[#f97316]',
    badgeBg: 'bg-[#dc2626] text-white',
    tintCard: 'bg-gradient-to-br from-white via-[#fff5f5] to-[#fee2e2]',
    hoverBorder: 'hover:border-[#ef4444]',
  },
};
