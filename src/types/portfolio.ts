export type NavSection = 'home' | 'about' | 'projects' | 'summary';

export type ProjectCategory = 'all' | 'foundation' | 'ai-skills' | 'collab-ethics';

export type ProjectStatusFilter = 'all' | 'completed' | 'in-progress';

export type ProjectId =
  | 'bai-1'
  | 'bai-2'
  | 'bai-3'
  | 'bai-4'
  | 'bai-5'
  | 'bai-6'
  | 'giua-ki';

export interface ProfileData {
  fullName: string;
  studentId: string;
  className: string;
  faculty: string;
  university: string;
  email: string;
  courseName: string;
  semester: string;
  heroTitle: string;
  heroLead: string;
  bio: string;
  learningGoals: string[];
  portfolioGoals: string[];
  avatarDataUrl: string | null;
}

export interface EvidencePdfMeta {
  name: string;
  size: number;
  updatedAt: string;
  url?: string;
}

export interface ProjectItem {
  id: ProjectId;
  order: number;
  label: string; // e.g. "Bài 1"
  sectionRef: string; // e.g. "Mục 1.4 · Bài tập 1"
  title: string;
  shortTitle: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  skillLabel: string;
  summary: string;
  workflow: string[];
  outcome: string;
  toolsUsed: string[];
  externalUrl: string;
  youtubeUrl?: string;
  evidenceImageUrl: string | null;
  evidencePdf?: EvidencePdfMeta | null;
  completed: boolean;
  updatedAt: string;
}

export interface FolderNode {
  id: string;
  name: string;
  type: 'folder' | 'file';
  description?: string;
  ruleNote?: string;
  children?: FolderNode[];
}

export interface CraapSource {
  id: string;
  title: string;
  authorYear: string;
  sourceType: 'Bài báo khoa học' | 'Giáo trình' | 'Báo cáo tổ chức' | 'Blog chuyên môn';
  queryUsed: string;
  currency: number; // 1-5
  relevance: number; // 1-5
  authority: number; // 1-5
  accuracy: number; // 1-5
  purpose: number; // 1-5
  url: string;
  verdict: 'Đạt chuẩn học thuật' | 'Tham khảo bổ sung' | 'Cần kiểm chứng';
}

export interface PromptComparison {
  id: string;
  taskLabel: string;
  taskGoal: string;
  beforePrompt: string;
  afterPrompt: string;
  frameworkParts: { label: string; content: string }[];
  beforeIssue: string;
  afterResult: string;
  improvements: string[];
}

export type KanbanStatus = 'todo' | 'doing' | 'done';

export interface KanbanTask {
  id: string;
  title: string;
  assignee: string;
  dueDate: string;
  tool: string;
  status: KanbanStatus;
  deliverable: string;
}

export interface ResponsiblePrinciple {
  id: string;
  number: string;
  title: string;
  description: string;
  exampleAction: string;
  pledged: boolean;
}

export interface ReflectionData {
  highlights: string;
  challenges: string;
  futureVision: string;
  overallNote: string;
}

export interface ChecklistItem {
  id: string;
  label: string;
  detail: string;
  checked: boolean;
}

export interface PortfolioState {
  version: number;
  profile: ProfileData;
  projects: ProjectItem[];
  kanbanTasks: KanbanTask[];
  principles: ResponsiblePrinciple[];
  reflection: ReflectionData;
  checklist: ChecklistItem[];
}
