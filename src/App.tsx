import { useEffect, useState } from 'react';
import { AboutView } from './components/AboutView';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { Navbar } from './components/Navbar';
import { ProjectsView } from './components/ProjectsView';
import { SummaryView } from './components/SummaryView';
import type {
  KanbanStatus,
  NavSection,
  PortfolioState,
  ProjectId,
} from './types/portfolio';
import {
  buildHashRoute,
  calculateCompletionStats,
  parseHashRoute,
} from './utils/portfolioLogic';
import { loadPortfolioState } from './utils/storage';

const KANBAN_ORDER: KanbanStatus[] = ['todo', 'doing', 'done'];

export default function App() {
  const [state, setState] = useState<PortfolioState>(() => loadPortfolioState());
  const [route, setRoute] = useState<{ section: NavSection; projectId: ProjectId | null }>(() =>
    parseHashRoute(typeof window !== 'undefined' ? window.location.hash : '')
  );

  // Listen to browser back/forward hash changes
  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseHashRoute(window.location.hash));
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (section: NavSection, projectId: ProjectId | null = null) => {
    const nextHash = buildHashRoute(section, projectId);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    setRoute({ section, projectId });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const stats = calculateCompletionStats(state.projects, state.checklist);

  const handleMoveKanbanTask = (taskId: string, direction: -1 | 1) => {
    setState((prev) => ({
      ...prev,
      kanbanTasks: prev.kanbanTasks.map((task) => {
        if (task.id !== taskId) return task;
        const currentIdx = KANBAN_ORDER.indexOf(task.status);
        const nextIdx = Math.max(0, Math.min(KANBAN_ORDER.length - 1, currentIdx + direction));
        return { ...task, status: KANBAN_ORDER[nextIdx] };
      }),
    }));
  };

  const handleTogglePrinciple = (principleId: string) => {
    setState((prev) => ({
      ...prev,
      principles: prev.principles.map((item) =>
        item.id === principleId ? { ...item, pledged: !item.pledged } : item
      ),
    }));
  };

  return (
    <div className="flex min-h-screen flex-col text-ink">
      <Navbar
        activeSection={route.section}
        onNavigate={(section) => navigate(section, null)}
      />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        {route.section === 'home' && (
          <HomeView
            profile={state.profile}
            projects={state.projects}
            completedProjects={stats.completedProjects}
            checklistPercent={stats.checklistPercent}
            onNavigate={navigate}
          />
        )}

        {route.section === 'about' && (
          <AboutView
            profile={state.profile}
            projects={state.projects}
            onNavigate={navigate}
          />
        )}

        {route.section === 'projects' && (
          <ProjectsView
            projects={state.projects}
            selectedProjectId={route.projectId}
            kanbanTasks={state.kanbanTasks}
            principles={state.principles}
            onSelectProject={(projectId) => navigate('projects', projectId)}
            onMoveKanbanTask={handleMoveKanbanTask}
            onTogglePrinciple={handleTogglePrinciple}
          />
        )}

        {route.section === 'summary' && (
          <SummaryView
            projects={state.projects}
            reflection={state.reflection}
            onOpenProject={(projectId) => navigate('projects', projectId)}
          />
        )}
      </main>

      <Footer
        profile={state.profile}
        onNavigate={(section) => navigate(section, null)}
      />
    </div>
  );
}
