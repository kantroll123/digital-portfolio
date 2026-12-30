import type { NavSection, ProfileData } from '../types/portfolio';
import { buildHashRoute } from '../utils/portfolioLogic';

interface FooterProps {
  profile: ProfileData;
  onNavigate: (section: NavSection) => void;
}

export function Footer({ profile, onNavigate }: FooterProps) {
  return (
    <footer className="mt-20 border-t border-white/80 bg-white/75 backdrop-blur-md">
      <div
        aria-hidden="true"
        className="h-[3px] w-full bg-gradient-to-r from-[#2563eb] via-[#06b6d4] via-50% to-[#e11d48]"
      />
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1.5">
            <p className="font-display text-lg font-bold tracking-tight text-ink">Digital Portfolio</p>
            <p className="text-sm text-ink-muted">
              {profile.fullName}
              <span aria-hidden="true" className="mx-2 text-ink-subtle">·</span>
              MSSV <span className="font-mono tabular-nums">{profile.studentId}</span>
              <span aria-hidden="true" className="mx-2 text-ink-subtle">·</span>
              {profile.email}
            </p>
            <p className="text-xs text-ink-subtle">
              {profile.courseName} — {profile.semester}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink-muted">
            <a
              href={buildHashRoute('home')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="hover:text-forest transition-colors"
            >
              Trang chủ
            </a>
            <a
              href={buildHashRoute('about')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('about');
              }}
              className="hover:text-forest transition-colors"
            >
              Giới thiệu
            </a>
            <a
              href={buildHashRoute('projects')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('projects');
              }}
              className="hover:text-forest transition-colors"
            >
              Dự án
            </a>
            <a
              href={buildHashRoute('summary')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('summary');
              }}
              className="hover:text-forest transition-colors"
            >
              Tổng kết
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
