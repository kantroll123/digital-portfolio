import { ArrowRight, Mail } from 'lucide-react';
import type { NavSection, ProfileData, ProjectId, ProjectItem } from '../types/portfolio';
import { CHAPTER_THEMES } from '../utils/chapterTheme';
import { buildHashRoute, getInitials } from '../utils/portfolioLogic';

interface HomeViewProps {
  profile: ProfileData;
  projects: ProjectItem[];
  completedProjects: number;
  checklistPercent: number;
  onNavigate: (section: NavSection, projectId?: ProjectId | null) => void;
}

const ROADMAP_STEPS = [
  {
    step: '01',
    title: 'Nền tảng Portfolio',
    description: 'Giới thiệu bản thân và mục tiêu học tập.',
    target: 'about' as NavSection,
    cta: 'Xem giới thiệu',
    cardClass:
      'bg-gradient-to-br from-white via-[#eff6ff] to-[#dbeafe] border-[#93c5fd] shadow-[0_14px_30px_-20px_rgba(29,78,216,0.45)]',
    badgeClass: 'bg-[#1d4ed8] text-white shadow-sm',
    ctaClass: 'text-[#1d4ed8] hover:text-[#1e3a8a]',
  },
  {
    step: '02',
    title: '7 bài tập & dự án',
    description: 'Sản phẩm từ Mục 1.4–6.4 và video nhóm giữa kì.',
    target: 'projects' as NavSection,
    cta: 'Xem dự án',
    cardClass:
      'bg-gradient-to-br from-white via-[#ecfdf5] to-[#d1fae5] border-[#6ee7b7] shadow-[0_14px_30px_-20px_rgba(4,120,87,0.45)]',
    badgeClass: 'bg-[#047857] text-white shadow-sm',
    ctaClass: 'text-[#047857] hover:text-[#064e3b]',
  },
  {
    step: '03',
    title: 'Tổng kết & hoàn thiện',
    description: 'Cảm nhận cá nhân, danh sách link và kiểm tra.',
    target: 'summary' as NavSection,
    cta: 'Xem tổng kết',
    cardClass:
      'bg-gradient-to-br from-white via-[#fff7ed] to-[#ffedd5] border-[#fdba74] shadow-[0_14px_30px_-20px_rgba(194,65,12,0.42)]',
    badgeClass: 'bg-[#c2410c] text-white shadow-sm',
    ctaClass: 'text-[#c2410c] hover:text-[#9a3412]',
  },
];

const MARQUEE_ITEMS = [
  '01 Quản lý tệp & thư mục',
  '02 Tìm kiếm học thuật CRAAP',
  '03 Kỹ thuật viết Prompt AI',
  '04 Hợp tác dự án nhóm',
  '05 Sáng tạo nội dung số',
  '06 Đạo đức & liêm chính AI',
  '07 Video ngắn giữa kì (YouTube)',
];

export function HomeView({
  profile,
  projects,
  completedProjects,
  checklistPercent,
  onNavigate,
}: HomeViewProps) {

  return (
    <div className="animate-page-enter space-y-12 sm:space-y-14">
      {/* Split-screen Expressive Hero */}
      <section className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col justify-center lg:col-span-7">
          <p className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-semibold">
            <span className="text-[#1d4ed8]">{profile.courseName}</span>
            <span aria-hidden="true" className="text-ink-subtle">·</span>
            <span className="whitespace-nowrap text-[#be123c]">{profile.semester}</span>
          </p>

          <h1 className="mt-4 font-display text-[clamp(2.4rem,4.5vw,3.85rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-ink">
            Hồ sơ năng lực số và{' '}
            <span className="bg-gradient-to-r from-[#2563eb] via-[#7c3aed] to-[#e11d48] bg-clip-text text-transparent">
              ứng&nbsp;dụng AI
            </span>{' '}
            trong học&nbsp;tập
          </h1>

          {/* Frosted personal info card */}
          <dl className="mt-7 grid grid-cols-1 gap-4 rounded-2xl border border-white/90 bg-white/80 p-4 shadow-[0_10px_30px_-18px_rgba(14,23,42,0.22)] backdrop-blur-md sm:grid-cols-[auto_1.25fr_1fr] sm:gap-6 sm:px-5">
            <div>
              <dt className="text-xs font-medium text-ink-subtle">MSSV</dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold text-[#1d4ed8] tabular-nums">
                {profile.studentId}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-ink-subtle">Lớp &amp; Khoa</dt>
              <dd className="mt-0.5 text-sm font-semibold text-ink">
                {profile.className} · {profile.faculty}
              </dd>
            </div>
            <div className="min-w-0">
              <dt className="text-xs font-medium text-ink-subtle">Email</dt>
              <dd className="mt-0.5 truncate">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex max-w-full items-center gap-1.5 text-sm font-semibold text-[#0e7490] hover:underline truncate"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span className="truncate">{profile.email}</span>
                </a>
              </dd>
            </div>
          </dl>

          <div className="mt-8 flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563eb] via-[#6d28d9] to-[#e11d48] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_12px_26px_-10px_rgba(109,40,217,0.65)] transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[0_16px_30px_-10px_rgba(109,40,217,0.75)] cursor-pointer whitespace-nowrap shrink-0"
            >
              Xem dự án
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="inline-flex min-h-[44px] items-center px-1 text-sm font-semibold text-ink underline decoration-[#6d28d9]/50 decoration-2 underline-offset-[6px] transition-colors duration-150 hover:text-[#6d28d9] hover:decoration-[#6d28d9] cursor-pointer whitespace-nowrap shrink-0"
            >
              Giới thiệu chi tiết
            </button>
          </div>
        </div>

        {/* Right visual anchor: Bold Color-Block Studio Portrait Card */}
        <div className="lg:col-span-5 flex flex-col">
          <div className="flex h-full flex-col overflow-hidden rounded-3xl border-2 border-white bg-white shadow-[0_24px_55px_-22px_rgba(37,99,235,0.42)]">
            <div className="relative aspect-[4/3.5] w-full flex-1 overflow-hidden bg-gradient-to-br from-[#1d4ed8] via-[#7c3aed] via-52% to-[#e11d48]">
              {profile.avatarDataUrl ? (
                <img
                  src={profile.avatarDataUrl}
                  alt={`Ảnh chân dung của ${profile.fullName}`}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="relative flex h-full w-full flex-col items-center justify-center p-8 text-center text-white">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 360 320"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                  >
                    <defs>
                      <linearGradient id="sunArc" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#fde047" stopOpacity="0.85" />
                        <stop offset="100%" stopColor="#fb923c" stopOpacity="0.2" />
                      </linearGradient>
                    </defs>
                    <circle cx="300" cy="48" r="64" fill="url(#sunArc)" />
                    <circle cx="52" cy="276" r="56" fill="#22d3ee" fillOpacity="0.28" />
                    <circle cx="180" cy="160" r="118" fill="none" stroke="white" strokeOpacity="0.22" strokeWidth="1.4" />
                    <circle cx="180" cy="160" r="88" fill="none" stroke="white" strokeOpacity="0.28" strokeWidth="1.2" strokeDasharray="5 7" />
                    <circle cx="272" cy="214" r="7" fill="#fde047" />
                    <circle cx="88" cy="100" r="5" fill="#67e8f9" />
                  </svg>

                  <div className="relative flex h-28 w-28 items-center justify-center rounded-full border-2 border-white/60 bg-white/20 shadow-lg backdrop-blur-xs">
                    <span className="font-display text-4xl font-extrabold tracking-tight text-white">
                      {getInitials(profile.fullName)}
                    </span>
                  </div>
                  <p className="relative mt-4 text-xs font-semibold tracking-wide text-white/95">
                    {profile.faculty}
                  </p>
                </div>
              )}
            </div>

            <div className="flex flex-col gap-3 bg-gradient-to-br from-white to-[#f5f8ff] p-5 sm:p-6">
              <div className="min-w-0">
                <p className="font-display text-2xl font-bold leading-tight tracking-tight text-ink">
                  {profile.fullName}
                </p>
                <p className="mt-1 text-xs font-medium text-ink-muted truncate">
                  {profile.university}
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-rule/80 pt-3 text-xs text-ink-subtle">
                <span className="truncate">
                  MSSV <span className="font-mono font-semibold tabular-nums text-ink">{profile.studentId}</span>
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-1 font-semibold text-[#1d4ed8] hover:text-[#5b21b6] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Hồ sơ đầy đủ
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Rich Bold Gradient 4-column summary strip */}
      <section aria-label="Tổng quan nhanh">
        <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div className="rounded-2xl bg-gradient-to-br from-[#1d4ed8] to-[#0284c7] px-5 py-5 text-white shadow-[0_14px_28px_-14px_rgba(29,78,216,0.55)]">
            <dt className="text-xs font-medium text-white/85">Bài tập</dt>
            <dd className="mt-1 font-display text-3xl font-extrabold tabular-nums">
              0{projects.length}
            </dd>
          </div>
          <div className="rounded-2xl bg-gradient-to-br from-[#5b21b6] to-[#7c3aed] px-5 py-5 text-white shadow-[0_14px_28px_-14px_rgba(91,33,182,0.55)]">
            <dt className="text-xs font-medium text-white/85">Hoàn thiện</dt>
            <dd className="mt-1 font-display text-3xl font-extrabold tabular-nums">
              {completedProjects}/{projects.length}
            </dd>
          </div>
          <div className="rounded-2xl bg-gradient-to-br from-[#047857] to-[#0d9488] px-5 py-5 text-white shadow-[0_14px_28px_-14px_rgba(4,120,87,0.55)]">
            <dt className="text-xs font-medium text-white/85">Kiểm tra</dt>
            <dd className="mt-1 font-display text-3xl font-extrabold tabular-nums">
              {checklistPercent}%
            </dd>
          </div>
          <div className="rounded-2xl bg-gradient-to-br from-[#c2410c] to-[#d97706] px-5 py-5 text-white shadow-[0_14px_28px_-14px_rgba(194,65,12,0.55)]">
            <dt className="text-xs font-medium text-white/85">Nhóm kỹ năng</dt>
            <dd className="mt-1 font-display text-3xl font-extrabold tabular-nums">
              03
            </dd>
          </div>
        </dl>
      </section>

      {/* High-contrast marquee ribbon divider */}
      <div
        aria-hidden="true"
        className="overflow-hidden rounded-2xl bg-[#0e172a] py-3.5 text-white shadow-[0_14px_30px_-18px_rgba(14,23,42,0.45)]"
      >
        <div className="animate-marquee flex items-center gap-8 text-xs font-semibold tracking-wide sm:text-sm">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-8 whitespace-nowrap">
              <span>{item}</span>
              <span className="text-[#38bdf8]">·</span>
            </span>
          ))}
        </div>
      </div>

      {/* Vibrant 3-Step Roadmap */}
      <section aria-labelledby="roadmap-heading" className="space-y-6">
        <h2 id="roadmap-heading" className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
          Lộ trình 3 bước
        </h2>

        <div className="grid gap-5 md:grid-cols-3">
          {ROADMAP_STEPS.map((item) => (
            <div
              key={item.step}
              className={`flex flex-col justify-between rounded-2xl border p-6 transition-all duration-150 hover:-translate-y-1 hover:shadow-md ${item.cardClass}`}
            >
              <div>
                <div
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-xl font-mono text-sm font-semibold tabular-nums ${item.badgeClass}`}
                >
                  {item.step}
                </div>
                <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-ink">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{item.description}</p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate(item.target)}
                className={`mt-5 inline-flex w-fit items-center gap-1.5 text-sm font-semibold transition-colors cursor-pointer ${item.ctaClass}`}
              >
                {item.cta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Color-rich 6 projects bento grid */}
      <section aria-labelledby="selected-heading" className="space-y-6">
        <div className="flex items-end justify-between gap-3">
          <h2 id="selected-heading" className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            {projects.length} bài tập &amp; dự án
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1d4ed8] hover:text-[#5b21b6] cursor-pointer whitespace-nowrap shrink-0"
          >
            Xem tất cả
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => {
            const theme = CHAPTER_THEMES[project.id];
            const isFeaturedWide = project.id === 'giua-ki';
            return (
              <a
                key={project.id}
                href={buildHashRoute('projects', project.id)}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('projects', project.id);
                }}
                className={`group flex flex-col justify-between overflow-hidden rounded-2xl border transition-all duration-150 hover:-translate-y-1 hover:shadow-lg ${theme.tintCard} ${theme.border} ${theme.hoverBorder} ${
                  isFeaturedWide ? 'md:col-span-2 lg:col-span-3' : ''
                }`}
              >
                <div className={`h-2 w-full ${theme.bar}`} aria-hidden="true" />
                <div
                  className={`flex flex-1 flex-col justify-between p-5 ${
                    isFeaturedWide ? 'sm:flex-row sm:items-center sm:gap-6 sm:p-6' : ''
                  }`}
                >
                  <div className={isFeaturedWide ? 'min-w-0 flex-1' : ''}>
                    <div className={`flex items-center gap-2 ${isFeaturedWide ? 'justify-start' : 'justify-between'}`}>
                      <span
                        className={`inline-flex h-8 w-8 items-center justify-center rounded-lg font-mono text-xs font-semibold tabular-nums ${theme.badgeBg}`}
                      >
                        0{project.order}
                      </span>
                      <span className="text-xs font-medium text-ink-subtle truncate">
                        {isFeaturedWide ? project.sectionRef : project.sectionRef.split('·')[0].trim()}
                      </span>
                    </div>
                    <h3
                      className={`mt-3.5 font-display font-bold leading-snug tracking-tight text-ink transition-colors group-hover:text-[#1d4ed8] ${
                        isFeaturedWide ? 'text-xl sm:text-2xl' : 'text-lg'
                      }`}
                    >
                      {isFeaturedWide ? project.title : project.shortTitle}
                    </h3>
                    <p
                      className={`mt-1.5 leading-relaxed text-ink-muted ${
                        isFeaturedWide ? 'max-w-2xl text-sm' : 'text-xs line-clamp-2'
                      }`}
                    >
                      {project.summary}
                    </p>
                  </div>
                  <div
                    className={`flex items-center justify-between text-xs ${
                      isFeaturedWide
                        ? 'mt-4 border-t border-black/8 pt-3 sm:mt-0 sm:shrink-0 sm:flex-col sm:items-end sm:gap-2 sm:border-t-0 sm:pt-0'
                        : 'mt-4 border-t border-black/8 pt-3'
                    }`}
                  >
                    <span className="font-medium text-ink-subtle truncate">{project.categoryLabel}</span>
                    <span className={`inline-flex items-center gap-1 font-semibold shrink-0 ${theme.text}`}>
                      {isFeaturedWide ? 'Mở & xem video' : 'Mở'}
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </section>
    </div>
  );
}
