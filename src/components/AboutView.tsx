import { ArrowRight, Mail } from 'lucide-react';
import type { NavSection, ProfileData, ProjectId, ProjectItem } from '../types/portfolio';
import { CHAPTER_THEMES } from '../utils/chapterTheme';
import { getInitials } from '../utils/portfolioLogic';

interface AboutViewProps {
  profile: ProfileData;
  projects: ProjectItem[];
  onNavigate: (section: NavSection, projectId?: ProjectId | null) => void;
}

export function AboutView({
  profile,
  projects,
  onNavigate,
}: AboutViewProps) {

  return (
    <div className="animate-page-enter space-y-16">
      {/* Intro Header */}
      <section className="grid gap-10 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-4">
          <div className="rounded-3xl border border-white/90 bg-white/85 p-6 shadow-[0_18px_45px_-22px_rgba(37,99,235,0.3)] backdrop-blur-md">
            <div className="relative mx-auto aspect-square w-44 overflow-hidden rounded-2xl border-2 border-white bg-gradient-to-br from-[#1d4ed8] via-[#7c3aed] via-52% to-[#e11d48] shadow-md flex items-center justify-center sm:w-full sm:max-w-[260px]">
              {profile.avatarDataUrl ? (
                <img
                  src={profile.avatarDataUrl}
                  alt={`Ảnh chân dung của ${profile.fullName}`}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex flex-col items-center justify-center text-white">
                  <span className="font-display text-5xl font-extrabold tracking-tight">
                    {getInitials(profile.fullName)}
                  </span>
                </div>
              )}
            </div>

            <dl className="mt-6 space-y-3 border-t border-rule pt-5 text-sm">
              <div className="flex justify-between gap-3">
                <dt className="text-ink-subtle">MSSV</dt>
                <dd className="font-mono text-ink tabular-nums">{profile.studentId}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-ink-subtle">Lớp / Khóa</dt>
                <dd className="text-right text-ink">{profile.className}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-ink-subtle">Khoa</dt>
                <dd className="text-right text-ink">{profile.faculty}</dd>
              </div>
              <div className="flex items-center justify-between gap-3 pt-1">
                <dt className="text-ink-subtle">Email</dt>
                <dd className="min-w-0">
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex max-w-full items-center gap-1.5 text-forest hover:underline truncate"
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span className="truncate">{profile.email}</span>
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="space-y-6 lg:col-span-8">
          <div className="border-b border-rule pb-6">
            <p className="text-xs font-semibold text-[#5b21b6]">Giới thiệu bản thân</p>
            <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
              {profile.fullName}
            </h1>
            <p className="mt-1.5 text-sm font-medium text-ink-muted">{profile.university}</p>
          </div>

          <p className="max-w-[68ch] text-base leading-[1.75] text-ink-muted">
            {profile.bio}
          </p>

          {/* Learning & Portfolio Goals */}
          <div className="grid gap-6 pt-2 md:grid-cols-2">
            <div className="space-y-4 rounded-2xl border border-[#93c5fd] bg-gradient-to-br from-white via-[#f5f9ff] to-[#e0edff] p-6">
              <h2 className="font-display text-xl font-bold tracking-tight text-[#1e3a8a]">
                Mục tiêu học tập
              </h2>
              <ul className="space-y-3 border-t border-[#bfdbfe] pt-4 text-sm leading-relaxed text-ink-muted">
                {profile.learningGoals.map((goal, idx) => (
                  <li key={idx} className="flex gap-3">
                    <span className="font-mono text-xs font-semibold text-[#1d4ed8] tabular-nums pt-0.5 shrink-0">
                      0{idx + 1}.
                    </span>
                    <span>{goal}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4 rounded-2xl border border-[#c4b5fd] bg-gradient-to-br from-white via-[#f7f4ff] to-[#ebe5ff] p-6">
              <h2 className="font-display text-xl font-bold tracking-tight text-[#4c1d95]">
                Mục tiêu của Portfolio này
              </h2>
              <ul className="space-y-3 border-t border-[#ddd6fe] pt-4 text-sm leading-relaxed text-ink-muted">
                {profile.portfolioGoals.map((goal, idx) => (
                  <li key={idx} className="flex gap-3">
                    <span className="font-mono text-xs font-semibold text-[#6d28d9] tabular-nums pt-0.5 shrink-0">
                      0{idx + 1}.
                    </span>
                    <span>{goal}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Digital Competency Map linking directly to Projects */}
      <section aria-labelledby="skills-map-heading" className="border-t border-rule/80 pt-10">
        <h2 id="skills-map-heading" className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
          Bản đồ kỹ năng
        </h2>

        <div className="mt-6 overflow-hidden rounded-2xl border border-white/90 bg-white/85 shadow-[0_14px_32px_-20px_rgba(14,23,42,0.25)] backdrop-blur-md">
          <div className="divide-y divide-rule/70">
            {projects.map((project) => {
              const theme = CHAPTER_THEMES[project.id];
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => onNavigate('projects', project.id)}
                  className="group flex w-full flex-col gap-2 px-5 py-4 text-left transition-colors hover:bg-paper/90 sm:flex-row sm:items-center sm:justify-between sm:px-6 cursor-pointer"
                >
                  <div className="flex items-center gap-3.5 min-w-0 sm:max-w-[44%]">
                    <span
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-lg font-mono text-xs font-semibold tabular-nums shrink-0 ${theme.badgeBg}`}
                    >
                      0{project.order}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-ink group-hover:text-[#1d4ed8] transition-colors truncate">
                        {project.skillLabel}
                      </p>
                      <p className="text-xs text-ink-subtle mt-0.5">{project.categoryLabel}</p>
                    </div>
                  </div>

                  <div className="min-w-0 flex-1 sm:px-4">
                    <p className="text-xs text-ink-muted truncate">{project.toolsUsed.join(' · ')}</p>
                  </div>

                  <div className={`flex items-center gap-1.5 text-xs font-semibold shrink-0 ${theme.text}`}>
                    <span>{project.label}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
