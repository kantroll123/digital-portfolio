import {
  ArrowLeft,
  ArrowRight,
  Check,
  Search,
} from 'lucide-react';
import { useState } from 'react';
import type {
  KanbanTask,
  ProjectCategory,
  ProjectId,
  ProjectItem,
  ResponsiblePrinciple,
} from '../types/portfolio';
import { CHAPTER_THEMES } from '../utils/chapterTheme';
import {
  buildHashRoute,
  filterProjects,
} from '../utils/portfolioLogic';
import { PdfEvidenceCard } from './PdfEvidenceCard';
import { ProjectArtifact } from './ProjectArtifacts';

interface ProjectsViewProps {
  projects: ProjectItem[];
  selectedProjectId: ProjectId | null;
  kanbanTasks: KanbanTask[];
  principles: ResponsiblePrinciple[];
  onSelectProject: (projectId: ProjectId | null) => void;
  onMoveKanbanTask: (taskId: string, direction: -1 | 1) => void;
  onTogglePrinciple: (id: string) => void;
}

const CATEGORY_TABS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'Tất cả' },
  { id: 'foundation', label: 'Nền tảng số' },
  { id: 'ai-skills', label: 'Kỹ năng AI' },
  { id: 'collab-ethics', label: 'Hợp tác & Đạo đức' },
];

export function ProjectsView({
  projects,
  selectedProjectId,
  kanbanTasks,
  principles,
  onSelectProject,
  onMoveKanbanTask,
  onTogglePrinciple,
}: ProjectsViewProps) {
  const [category, setCategory] = useState<ProjectCategory>('all');
  const [query, setQuery] = useState('');

  const selectedProject = selectedProjectId
    ? projects.find((p) => p.id === selectedProjectId) ?? null
    : null;

  if (selectedProject) {
    const idx = projects.findIndex((p) => p.id === selectedProject.id);
    const prevProject = idx > 0 ? projects[idx - 1] : null;
    const nextProject = idx < projects.length - 1 ? projects[idx + 1] : null;

    return (
      <ProjectDetailView
        project={selectedProject}
        prevProject={prevProject}
        nextProject={nextProject}
        kanbanTasks={kanbanTasks}
        principles={principles}
        onBack={() => onSelectProject(null)}
        onSelectProject={onSelectProject}
        onMoveKanbanTask={onMoveKanbanTask}
        onTogglePrinciple={onTogglePrinciple}
      />
    );
  }

  const filtered = filterProjects(projects, {
    category,
    status: 'all',
    query,
  });

  return (
    <div className="animate-page-enter space-y-10">
      <div className="max-w-xl">
        <p className="text-xs font-semibold text-[#1d4ed8]">Bước 2 · Mục 1.4 – 6.4 &amp; Giữa kì</p>
        <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
          Dự án &amp; bài tập
        </h1>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="flex flex-col gap-4 rounded-2xl border border-white/90 bg-white/80 p-3.5 shadow-[0_10px_28px_-18px_rgba(14,23,42,0.22)] backdrop-blur-md lg:flex-row lg:items-center lg:justify-between">
        <div
          role="tablist"
          aria-label="Lọc theo nhóm kỹ năng"
          className="flex flex-wrap items-center gap-1 rounded-xl bg-linen/80 p-1 w-fit"
        >
          {CATEGORY_TABS.map((tab) => {
            const active = category === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setCategory(tab.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'bg-gradient-to-r from-[#2563eb] to-[#6d28d9] text-white shadow-xs'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {tab.id === 'all' ? `${tab.label} (${projects.length})` : tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-subtle"
              aria-hidden="true"
            />
            <label htmlFor="project-search" className="sr-only">
              Tìm kiếm bài tập
            </label>
            <input
              id="project-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm tên bài, kỹ năng, công cụ..."
              className="min-h-[40px] w-full rounded-md border border-rule bg-white pl-9 pr-3 text-sm text-ink placeholder:text-ink-subtle focus:border-forest focus:outline-none sm:w-72"
            />
          </div>
        </div>
      </div>

      {/* Project Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-rule bg-white px-6 py-14 text-center">
          <p className="font-serif text-xl font-medium text-ink">
            Không tìm thấy bài tập phù hợp
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory('all');
              setQuery('');
            }}
            className="mt-4 inline-flex min-h-[40px] items-center rounded-md border border-rule bg-paper px-4 py-2 text-xs font-medium text-ink hover:border-forest hover:text-forest cursor-pointer"
          >
            Đặt lại bộ lọc
          </button>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {filtered.map((project, idx) => {
            const theme = CHAPTER_THEMES[project.id];
            const isOddLast = filtered.length % 2 === 1 && idx === filtered.length - 1;
            return (
              <article
                key={project.id}
                className={`group flex flex-col justify-between overflow-hidden rounded-2xl border shadow-[0_12px_28px_-20px_rgba(14,23,42,0.28)] transition-all duration-150 hover:-translate-y-1 hover:shadow-lg ${theme.tintCard} ${theme.border} ${theme.hoverBorder} ${
                  isOddLast && project.id === 'giua-ki' ? 'md:col-span-2' : ''
                }`}
              >
                <div className={`h-2 w-full ${theme.bar}`} aria-hidden="true" />
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                        <span
                          className={`inline-flex h-8 w-8 items-center justify-center rounded-lg font-mono text-xs font-semibold tabular-nums ${theme.badgeBg}`}
                        >
                          0{project.order}
                        </span>
                        <span className="font-medium text-ink-subtle">{project.sectionRef}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.categoryLabel}</span>
                      </div>
                      <span
                        className={`inline-flex items-center gap-1 font-semibold whitespace-nowrap ${
                          project.completed ? 'text-[#047857]' : 'text-amber-text'
                        }`}
                      >
                        {project.completed && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                        {project.completed ? 'Hoàn thiện' : 'Đang cập nhật'}
                      </span>
                    </div>

                    <h2 className="mt-4 font-display text-xl font-bold leading-snug tracking-tight text-ink sm:text-2xl">
                      <a
                        href={buildHashRoute('projects', project.id)}
                        onClick={(e) => {
                          e.preventDefault();
                          onSelectProject(project.id);
                        }}
                        className="hover:text-[#1d4ed8] transition-colors"
                      >
                        {project.label}: {project.title}
                      </a>
                    </h2>

                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-end border-t border-black/8 pt-4">
                    <a
                      href={buildHashRoute('projects', project.id)}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectProject(project.id);
                      }}
                      className={`inline-flex items-center gap-1.5 text-sm font-semibold whitespace-nowrap shrink-0 ${theme.text}`}
                    >
                      Mở bài tập
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* ----------------------------- Detail View ----------------------------- */

interface ProjectDetailViewProps {
  project: ProjectItem;
  prevProject: ProjectItem | null;
  nextProject: ProjectItem | null;
  kanbanTasks: KanbanTask[];
  principles: ResponsiblePrinciple[];
  onBack: () => void;
  onSelectProject: (projectId: ProjectId) => void;
  onMoveKanbanTask: (taskId: string, direction: -1 | 1) => void;
  onTogglePrinciple: (id: string) => void;
}

function ProjectDetailView({
  project,
  prevProject,
  nextProject,
  kanbanTasks,
  principles,
  onBack,
  onSelectProject,
  onMoveKanbanTask,
  onTogglePrinciple,
}: ProjectDetailViewProps) {
  return (
    <div className="animate-page-enter space-y-10">
      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-ink-muted hover:text-forest transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Quay lại danh sách Dự án
        </button>

        {project.completed && (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest">
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
            Đã hoàn thiện
          </span>
        )}
      </div>

      {/* Header */}
      <header className="border-b border-rule pb-8">
        <p className="text-xs font-medium text-ink-muted">
          <span className="text-forest font-semibold">{project.label}</span>
          <span aria-hidden="true" className="mx-2 text-ink-subtle">·</span>
          <span>{project.sectionRef}</span>
          <span aria-hidden="true" className="mx-2 text-ink-subtle">·</span>
          <span>{project.categoryLabel}</span>
          <span aria-hidden="true" className="mx-2 text-ink-subtle">·</span>
          <span className="tabular-nums">
            Cập nhật <span className="font-mono">{project.updatedAt}</span>
          </span>
        </p>

        <h1 className="mt-3 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
          {project.title}
        </h1>
        <p className="mt-4 max-w-[70ch] text-base leading-relaxed text-ink-muted">
          {project.summary}
        </p>
      </header>

      {/* Interactive Artifact Section */}
      <section aria-labelledby="artifact-heading" className="space-y-4">
        <h2 id="artifact-heading" className="font-serif text-2xl font-medium text-ink">
          Sản phẩm &amp; minh chứng tương tác
        </h2>
        <ProjectArtifact
          projectId={project.id}
          youtubeUrl={project.youtubeUrl ?? ''}
          kanbanTasks={kanbanTasks}
          principles={principles}
          onMoveKanbanTask={onMoveKanbanTask}
          onTogglePrinciple={onTogglePrinciple}
        />
      </section>

      {/* Workflow & Outcome */}
      <section className="grid gap-8 border-t border-rule pt-8 md:grid-cols-2">
        <div>
          <h2 className="font-serif text-xl font-medium text-ink">Quy trình thực hiện</h2>
          <ol className="mt-4 space-y-3 text-sm leading-relaxed text-ink-muted">
            {project.workflow.map((step, i) => (
              <li key={i} className="flex gap-3">
                <span className="font-mono text-xs font-medium text-forest tabular-nums pt-0.5 shrink-0">
                  0{i + 1}.
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="space-y-5">
          <div>
            <h2 className="font-serif text-xl font-medium text-ink">Kết quả đạt được</h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">{project.outcome}</p>
          </div>
          <div className="border-t border-rule pt-4">
            <h3 className="text-xs font-semibold text-ink">Công cụ &amp; phương pháp sử dụng</h3>
            <p className="mt-1.5 text-sm text-ink-muted">{project.toolsUsed.join(' · ')}</p>
          </div>
        </div>
      </section>

      {/* Full-Width Inline PDF Viewer */}
      <section className="border-t border-rule pt-8">
        <PdfEvidenceCard
          projectId={project.id}
          projectTitle={`${project.label}: ${project.shortTitle}`}
          evidencePdf={project.evidencePdf}
        />
      </section>

      {/* Previous / Next Navigation */}
      <nav
        aria-label="Điều hướng giữa các bài tập"
        className="flex flex-col gap-3 border-t border-rule pt-8 sm:flex-row sm:items-center sm:justify-between"
      >
        {prevProject ? (
          <a
            href={buildHashRoute('projects', prevProject.id)}
            onClick={(e) => {
              e.preventDefault();
              onSelectProject(prevProject.id);
            }}
            className="inline-flex items-center gap-2 text-sm font-medium text-ink-muted hover:text-forest transition-colors"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              {prevProject.label}: {prevProject.shortTitle}
            </span>
          </a>
        ) : (
          <span />
        )}

        {nextProject && (
          <a
            href={buildHashRoute('projects', nextProject.id)}
            onClick={(e) => {
              e.preventDefault();
              onSelectProject(nextProject.id);
            }}
            className="inline-flex items-center gap-2 text-sm font-medium text-ink-muted hover:text-forest transition-colors sm:ml-auto"
          >
            <span>
              {nextProject.label}: {nextProject.shortTitle}
            </span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        )}
      </nav>
    </div>
  );
}
