import {
  ArrowRight,
  Check,
  ExternalLink,
  Printer,
} from 'lucide-react';
import type {
  ProjectId,
  ProjectItem,
  ReflectionData,
} from '../types/portfolio';
import {
  buildHashRoute,
  calculateCompletionStats,
  isSafeExternalUrl,
} from '../utils/portfolioLogic';

interface SummaryViewProps {
  projects: ProjectItem[];
  reflection: ReflectionData;
  onOpenProject: (projectId: ProjectId) => void;
}

export function SummaryView({
  projects,
  reflection,
  onOpenProject,
}: SummaryViewProps) {
  const stats = calculateCompletionStats(projects, []);

  return (
    <div className="animate-page-enter space-y-14">
      <header className="flex flex-col gap-4 border-b border-rule pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold text-[#047857]">Bước 3 · Hoàn thiện</p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
            Tổng kết
          </h1>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="no-print inline-flex min-h-[40px] w-fit items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#6d28d9] px-4 py-2 text-xs font-semibold text-white shadow-sm hover:opacity-95 cursor-pointer whitespace-nowrap shrink-0"
        >
          <Printer className="h-3.5 w-3.5" aria-hidden="true" />
          In / Xuất PDF tổng kết
        </button>
      </header>

      {/* Personal Reflection Essays */}
      <section aria-labelledby="reflection-heading" className="grid gap-5 md:grid-cols-3">
        <h2 id="reflection-heading" className="sr-only">
          Trải nghiệm và cảm nhận cá nhân
        </h2>
        <article className="space-y-2.5 overflow-hidden rounded-2xl border border-[#93c5fd] bg-gradient-to-br from-white via-[#eff6ff] to-[#dbeafe] shadow-[0_14px_28px_-20px_rgba(29,78,216,0.45)]">
          <div className="h-2 w-full bg-gradient-to-r from-[#1d4ed8] to-[#3b82f6]" aria-hidden="true" />
          <div className="p-5 pt-3 space-y-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#1d4ed8] font-mono text-xs font-semibold text-white tabular-nums">
              01
            </span>
            <h3 className="font-display text-xl font-bold tracking-tight text-[#1e3a8a]">Điều tâm đắc</h3>
            <p className="text-sm leading-relaxed text-ink-muted">{reflection.highlights}</p>
          </div>
        </article>
        <article className="space-y-2.5 overflow-hidden rounded-2xl border border-[#fda4af] bg-gradient-to-br from-white via-[#fff1f2] to-[#ffe4e6] shadow-[0_14px_28px_-20px_rgba(190,18,60,0.42)]">
          <div className="h-2 w-full bg-gradient-to-r from-[#e11d48] to-[#fb7185]" aria-hidden="true" />
          <div className="p-5 pt-3 space-y-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#be123c] font-mono text-xs font-semibold text-white tabular-nums">
              02
            </span>
            <h3 className="font-display text-xl font-bold tracking-tight text-[#881337]">Khó khăn</h3>
            <p className="text-sm leading-relaxed text-ink-muted">{reflection.challenges}</p>
          </div>
        </article>
        <article className="space-y-2.5 overflow-hidden rounded-2xl border border-[#6ee7b7] bg-gradient-to-br from-white via-[#ecfdf5] to-[#d1fae5] shadow-[0_14px_28px_-20px_rgba(4,120,87,0.42)]">
          <div className="h-2 w-full bg-gradient-to-r from-[#059669] to-[#10b981]" aria-hidden="true" />
          <div className="p-5 pt-3 space-y-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#047857] font-mono text-xs font-semibold text-white tabular-nums">
              03
            </span>
            <h3 className="font-display text-xl font-bold tracking-tight text-[#064e3b]">Định hướng</h3>
            <p className="text-sm leading-relaxed text-ink-muted">{reflection.futureVision}</p>
          </div>
        </article>
      </section>

      {/* All Project Links Index Table */}
      <section aria-labelledby="links-table-heading" className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="links-table-heading" className="font-display text-2xl font-bold tracking-tight text-ink">
            Tổng hợp đường dẫn {projects.length} bài tập &amp; dự án
          </h2>
          <span className="text-xs font-medium text-forest tabular-nums">
            <span className="font-mono">{stats.completedProjects}/{stats.totalProjects}</span> hoàn thiện (<span className="font-mono">{stats.projectPercent}%</span>)
          </span>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-white/90 bg-white/85 shadow-[0_14px_32px_-20px_rgba(14,23,42,0.24)] backdrop-blur-md">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-rule/80 bg-linen/60 text-xs font-semibold text-ink-subtle">
                <th className="py-3 pl-5 pr-3 font-medium">Bài tập</th>
                <th className="py-3 px-3 font-medium">Mục học phần</th>
                <th className="py-3 px-3 font-medium">Trạng thái</th>
                <th className="py-3 pl-3 pr-5 text-right font-medium">Đường dẫn</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-rule">
              {projects.map((project) => (
                <tr key={project.id} className="hover:bg-paper/70 transition-colors">
                  <td className="py-3.5 pl-5 pr-3">
                    <p className="font-medium text-ink">
                      {project.label}: {project.shortTitle}
                    </p>
                    <p className="text-xs text-ink-subtle mt-0.5">{project.skillLabel}</p>
                  </td>
                  <td className="py-3.5 px-3 text-xs text-ink-muted whitespace-nowrap">
                    {project.sectionRef}
                  </td>
                  <td className="py-3.5 px-3 text-xs whitespace-nowrap">
                    <span
                      className={`inline-flex items-center gap-1 font-medium ${
                        project.completed ? 'text-forest' : 'text-amber-text'
                      }`}
                    >
                      {project.completed && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                      {project.completed ? 'Hoàn thiện' : 'Đang cập nhật'}
                    </span>
                  </td>
                  <td className="py-3.5 pl-3 pr-5 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-4">
                      <a
                        href={buildHashRoute('projects', project.id)}
                        onClick={(e) => {
                          e.preventDefault();
                          onOpenProject(project.id);
                        }}
                        className="inline-flex items-center gap-1 text-xs font-medium text-forest hover:underline"
                      >
                        Xem bài tập
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                      {project.externalUrl && isSafeExternalUrl(project.externalUrl) && (
                        <a
                          href={project.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-ink-muted hover:text-forest"
                        >
                          Tệp gốc
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
