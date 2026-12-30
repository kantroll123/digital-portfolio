import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronRight,
  Copy,
  ExternalLink,
  FileText,
  Folder,
  FolderOpen,
  Video,
  X,
} from 'lucide-react';
import { useState } from 'react';
import {
  AI_CONTENT_SHOWCASE,
  CRAAP_SOURCES_DATA,
  FOLDER_TREE_DATA,
  PROMPT_COMPARISONS_DATA,
  SEARCH_OPERATORS_GUIDE,
} from '../data/seedPortfolio';
import type {
  FolderNode,
  KanbanStatus,
  KanbanTask,
  ProjectId,
  ResponsiblePrinciple,
} from '../types/portfolio';
import {
  buildYouTubeEmbedUrl,
  calculateCraapScore,
  extractYouTubeVideoId,
  sortCraapSources,
  validateAcademicFileName,
} from '../utils/portfolioLogic';

/* ----------------------------- BÀI 1: Folder Tree ----------------------------- */

function FolderTreeArtifact() {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    root: true,
    'f-01': true,
    'f-01-bt': true,
  });
  const [selectedNode, setSelectedNode] = useState<FolderNode | null>(
    FOLDER_TREE_DATA.children?.[0]?.children?.[1]?.children?.[0] ?? null
  );
  const [sampleName, setSampleName] = useState('2026-10-12_CNSAI_Bai1_CayThuMuc_v2.png');

  const checkResult = validateAcademicFileName(sampleName);

  const toggleFolder = (id: string) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const renderNode = (node: FolderNode, depth: number) => {
    const isFolder = node.type === 'folder';
    const isOpen = !!expanded[node.id];
    const isSelected = selectedNode?.id === node.id;

    return (
      <li key={node.id}>
        <button
          type="button"
          onClick={() => {
            if (isFolder) toggleFolder(node.id);
            setSelectedNode(node);
          }}
          style={{ paddingLeft: `${depth * 18 + 10}px` }}
          className={`flex w-full items-center gap-2 rounded-md py-2 pr-3 text-left font-mono text-xs transition-colors cursor-pointer ${
            isSelected
              ? 'bg-sage-soft text-forest font-medium'
              : 'text-ink hover:bg-linen'
          }`}
        >
          {isFolder ? (
            <>
              {isOpen ? (
                <ChevronDown className="h-3.5 w-3.5 shrink-0 text-ink-subtle" aria-hidden="true" />
              ) : (
                <ChevronRight className="h-3.5 w-3.5 shrink-0 text-ink-subtle" aria-hidden="true" />
              )}
              {isOpen ? (
                <FolderOpen className="h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
              ) : (
                <Folder className="h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
              )}
            </>
          ) : (
            <>
              <span className="inline-block w-3.5 shrink-0" aria-hidden="true" />
              <FileText className="h-3.5 w-3.5 shrink-0 text-ink-subtle" aria-hidden="true" />
            </>
          )}
          <span className="truncate">{node.name}</span>
        </button>
        {isFolder && isOpen && node.children && (
          <ul className="space-y-0.5">
            {node.children.map((child) => renderNode(child, depth + 1))}
          </ul>
        )}
      </li>
    );
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="rounded-xl border border-rule bg-white p-5 lg:col-span-7">
        <div className="flex items-baseline justify-between border-b border-rule pb-3">
          <h3 className="font-serif text-lg font-medium text-ink">
            Cây thư mục tương tác
          </h3>
          <span className="text-xs text-ink-subtle">Nhấn để mở hoặc xem ghi chú</span>
        </div>
        <ul className="mt-3 space-y-0.5" aria-label="Cấu trúc thư mục học tập">
          {renderNode(FOLDER_TREE_DATA, 0)}
        </ul>
        {selectedNode && (
          <div className="mt-4 rounded-lg bg-linen px-4 py-3 text-xs leading-relaxed text-ink-muted">
            <p className="font-mono font-medium text-ink break-all">{selectedNode.name}</p>
            <p className="mt-1">
              {selectedNode.ruleNote || selectedNode.description || 'Thư mục tổ chức học phần.'}
            </p>
          </div>
        )}
      </div>

      {/* Live Academic File Naming Checker */}
      <div className="rounded-xl border border-rule bg-white p-5 lg:col-span-5">
        <h3 className="font-serif text-lg font-medium text-ink">
          Kiểm tra quy tắc đặt tên tệp
        </h3>
        <p className="mt-1 text-xs text-ink-muted">
          Thử nhập tên tệp theo mẫu <span className="font-mono text-ink">YYYY-MM-DD_MaMon_Ten_v1.ext</span>
        </p>

        <label htmlFor="filename-checker-input" className="sr-only">
          Nhập tên tệp để kiểm tra quy tắc
        </label>
        <input
          id="filename-checker-input"
          type="text"
          value={sampleName}
          onChange={(e) => setSampleName(e.target.value)}
          placeholder="Ví dụ: 2026-10-15_CNSAI_BaoCao_v1.pdf"
          className="mt-3 w-full rounded-md border border-rule bg-paper px-3 py-2.5 font-mono text-xs text-ink placeholder:text-ink-subtle focus:border-forest focus:outline-none"
        />

        <div className="mt-3 flex items-center justify-between text-xs">
          <span className="text-ink-muted">Kết quả kiểm tra</span>
          <span
            className={`font-semibold tabular-nums ${
              checkResult.valid ? 'text-forest' : 'text-amber-text'
            }`}
          >
            {checkResult.valid
              ? `Đạt chuẩn (${checkResult.score}/${checkResult.maxScore})`
              : `Cần chỉnh sửa (${checkResult.score}/${checkResult.maxScore})`}
          </span>
        </div>

        <ul className="mt-4 space-y-2.5 border-t border-rule pt-4 text-xs">
          {checkResult.rules.map((rule) => (
            <li key={rule.label} className="flex items-start gap-2.5">
              {rule.passed ? (
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest" aria-hidden="true" />
              ) : (
                <X className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-text" aria-hidden="true" />
              )}
              <div>
                <p className={rule.passed ? 'text-ink' : 'text-ink-muted font-medium'}>
                  {rule.label}
                </p>
                {!rule.passed && <p className="text-ink-subtle mt-0.5">{rule.hint}</p>}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ----------------------------- BÀI 2: CRAAP Table ----------------------------- */

function CraapArtifact() {
  const [sortBy, setSortBy] = useState<'score' | 'currency' | 'authority'>('score');
  const [onlyQualified, setOnlyQualified] = useState(false);

  const sortedSources = sortCraapSources(CRAAP_SOURCES_DATA, sortBy).filter((item) =>
    onlyQualified ? item.verdict === 'Đạt chuẩn học thuật' : true
  );

  return (
    <div className="space-y-6">
      {/* Search operators table */}
      <div className="rounded-xl border border-rule bg-white p-5 sm:p-6">
        <h3 className="font-serif text-lg font-medium text-ink">
          Toán tử tìm kiếm nâng cao đã vận dụng
        </h3>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead>
              <tr className="border-b border-rule text-xs text-ink-subtle">
                <th className="py-2.5 pr-4 font-medium">Toán tử</th>
                <th className="py-2.5 pr-4 font-medium">Mục đích</th>
                <th className="py-2.5 font-medium">Ví dụ truy vấn</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-rule">
              {SEARCH_OPERATORS_GUIDE.map((row) => (
                <tr key={row.operator}>
                  <td className="py-3 pr-4 font-mono text-xs font-medium text-forest whitespace-nowrap">
                    {row.operator}
                  </td>
                  <td className="py-3 pr-4 text-ink-muted">{row.purpose}</td>
                  <td className="py-3 font-mono text-xs text-ink">{row.example}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Interactive CRAAP evaluation table */}
      <div className="rounded-xl border border-rule bg-white p-5 sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-serif text-lg font-medium text-ink">
              Bảng chấm điểm nguồn tin theo khung CRAAP
            </h3>
            <p className="text-xs text-ink-muted mt-0.5">
              Mỗi tiêu chí chấm thang 1–5 (tối đa 25 điểm)
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-1 rounded-lg bg-linen p-1">
              {(
                [
                  { id: 'score', label: 'Tổng điểm' },
                  { id: 'currency', label: 'Cập nhật' },
                  { id: 'authority', label: 'Thẩm quyền' },
                ] as const
              ).map((btn) => (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setSortBy(btn.id)}
                  className={`rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    sortBy === btn.id
                      ? 'bg-white text-ink shadow-xs'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setOnlyQualified((prev) => !prev)}
              aria-pressed={onlyQualified}
              className={`rounded-md border px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                onlyQualified
                  ? 'border-forest bg-sage-soft text-forest'
                  : 'border-rule bg-white text-ink-muted hover:text-ink'
              }`}
            >
              {onlyQualified ? 'Chỉ nguồn đạt chuẩn' : 'Lọc đạt chuẩn'}
            </button>
          </div>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[700px] text-left text-sm">
            <thead>
              <tr className="border-b border-rule text-xs text-ink-subtle">
                <th className="py-2.5 pr-4 font-medium">Nguồn tài liệu</th>
                <th className="py-2.5 px-2 text-center font-medium" title="Currency">C</th>
                <th className="py-2.5 px-2 text-center font-medium" title="Relevance">R</th>
                <th className="py-2.5 px-2 text-center font-medium" title="Authority">A</th>
                <th className="py-2.5 px-2 text-center font-medium" title="Accuracy">A</th>
                <th className="py-2.5 px-2 text-center font-medium" title="Purpose">P</th>
                <th className="py-2.5 px-3 text-right font-medium">Tổng</th>
                <th className="py-2.5 pl-3 font-medium">Đánh giá</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-rule">
              {sortedSources.map((source) => {
                const total = calculateCraapScore(source);
                const isGood = source.verdict === 'Đạt chuẩn học thuật';
                return (
                  <tr key={source.id}>
                    <td className="py-3.5 pr-4">
                      <p className="font-medium text-ink">{source.title}</p>
                      <p className="text-xs text-ink-subtle mt-0.5">
                        {source.authorYear} · {source.sourceType}
                      </p>
                    </td>
                    <td className="py-3.5 px-2 text-center font-mono text-xs tabular-nums text-ink-muted">
                      {source.currency}
                    </td>
                    <td className="py-3.5 px-2 text-center font-mono text-xs tabular-nums text-ink-muted">
                      {source.relevance}
                    </td>
                    <td className="py-3.5 px-2 text-center font-mono text-xs tabular-nums text-ink-muted">
                      {source.authority}
                    </td>
                    <td className="py-3.5 px-2 text-center font-mono text-xs tabular-nums text-ink-muted">
                      {source.accuracy}
                    </td>
                    <td className="py-3.5 px-2 text-center font-mono text-xs tabular-nums text-ink-muted">
                      {source.purpose}
                    </td>
                    <td className="py-3.5 px-3 text-right font-mono text-sm font-semibold tabular-nums text-ink">
                      {total}/25
                    </td>
                    <td className="py-3.5 pl-3 text-xs whitespace-nowrap">
                      <span
                        className={`inline-flex items-center gap-1 font-medium ${
                          isGood ? 'text-forest' : 'text-amber-text'
                        }`}
                      >
                        {isGood ? (
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <X className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        {source.verdict}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ----------------------------- BÀI 3: Prompt Comparator ----------------------------- */

function PromptComparatorArtifact() {
  const [selectedId, setSelectedId] = useState(PROMPT_COMPARISONS_DATA[0].id);
  const [copied, setCopied] = useState(false);

  const active =
    PROMPT_COMPARISONS_DATA.find((item) => item.id === selectedId) ??
    PROMPT_COMPARISONS_DATA[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(active.afterPrompt);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-1 rounded-lg bg-linen p-1 w-fit">
        {PROMPT_COMPARISONS_DATA.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setSelectedId(item.id);
              setCopied(false);
            }}
            className={`rounded-md px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
              item.id === active.id
                ? 'bg-white text-ink shadow-xs'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            {item.taskLabel}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-rule bg-white p-5 sm:p-6 flex flex-col">
          <div className="flex items-baseline justify-between border-b border-rule pb-3">
            <h3 className="font-serif text-lg font-medium text-ink">Prompt ban đầu</h3>
            <span className="text-xs text-amber-text font-medium">Chưa tối ưu</span>
          </div>
          <p className="mt-4 rounded-lg bg-linen p-4 font-mono text-xs leading-relaxed text-ink-muted">
            “{active.beforePrompt}”
          </p>
          <p className="mt-4 text-sm leading-relaxed text-ink-muted">
            <strong className="font-semibold text-ink">Hạn chế gặp phải: </strong>
            {active.beforeIssue}
          </p>
        </div>

        <div className="rounded-xl border border-sage-border bg-white p-5 sm:p-6 flex flex-col">
          <div className="flex items-center justify-between border-b border-rule pb-3 gap-2">
            <h3 className="font-serif text-lg font-medium text-forest">
              Prompt tối ưu (R-C-T-F)
            </h3>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-md border border-rule bg-paper px-2.5 py-1 text-xs font-medium text-ink transition-colors hover:border-forest hover:text-forest cursor-pointer shrink-0"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-forest" aria-hidden="true" />
                  Đã sao chép
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  Sao chép
                </>
              )}
            </button>
          </div>
          <p className="mt-4 rounded-lg bg-sage-soft/60 p-4 font-mono text-xs leading-relaxed text-ink">
            “{active.afterPrompt}”
          </p>
          <p className="mt-4 text-sm leading-relaxed text-ink-muted">
            <strong className="font-semibold text-ink">Kết quả đạt được: </strong>
            {active.afterResult}
          </p>
        </div>
      </div>

      <div className="grid gap-6 rounded-xl border border-rule bg-white p-5 sm:p-6 md:grid-cols-2">
        <div>
          <h4 className="font-serif text-base font-medium text-ink">Bóc tách cấu trúc câu lệnh</h4>
          <dl className="mt-3 divide-y divide-rule text-sm">
            {active.frameworkParts.map((part) => (
              <div key={part.label} className="flex gap-3 py-2.5">
                <dt className="w-24 shrink-0 font-medium text-forest">{part.label}</dt>
                <dd className="text-ink-muted">{part.content}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <h4 className="font-serif text-base font-medium text-ink">Điểm cải tiến rõ rệt</h4>
          <ul className="mt-3 space-y-2.5 text-sm text-ink-muted">
            {active.improvements.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/* ----------------------------- BÀI 4: Kanban Board ----------------------------- */

const KANBAN_COLUMNS: { id: KanbanStatus; label: string }[] = [
  { id: 'todo', label: 'Cần làm' },
  { id: 'doing', label: 'Đang thực hiện' },
  { id: 'done', label: 'Hoàn thành' },
];

function KanbanArtifact({
  tasks,
  onMoveTask,
}: {
  tasks: KanbanTask[];
  onMoveTask: (taskId: string, direction: -1 | 1) => void;
}) {
  const [assigneeFilter, setAssigneeFilter] = useState<string>('all');
  const assignees = Array.from(new Set(tasks.map((t) => t.assignee)));

  const visibleTasks =
    assigneeFilter === 'all' ? tasks : tasks.filter((t) => t.assignee === assigneeFilter);

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="font-serif text-lg font-medium text-ink">
            Bảng Kanban điều phối nhóm (tương tác)
          </h3>
          <p className="text-xs text-ink-muted mt-0.5">
            Nhấn mũi tên trên từng thẻ để di chuyển trạng thái công việc giữa các cột.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <label htmlFor="kanban-filter" className="text-xs text-ink-subtle shrink-0">
            Lọc người phụ trách:
          </label>
          <select
            id="kanban-filter"
            value={assigneeFilter}
            onChange={(e) => setAssigneeFilter(e.target.value)}
            className="rounded-md border border-rule bg-white px-2.5 py-1.5 text-xs text-ink focus:border-forest focus:outline-none"
          >
            <option value="all">Tất cả thành viên</option>
            {assignees.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {KANBAN_COLUMNS.map((column, colIdx) => {
          const columnTasks = visibleTasks.filter((t) => t.status === column.id);
          return (
            <div key={column.id} className="rounded-xl border border-rule bg-linen/70 p-4">
              <div className="flex items-baseline justify-between border-b border-rule pb-2.5">
                <h4 className="text-sm font-semibold text-ink">{column.label}</h4>
                <span className="font-mono text-xs text-ink-subtle tabular-nums">
                  {columnTasks.length}
                </span>
              </div>

              <div className="mt-3 space-y-3">
                {columnTasks.length === 0 ? (
                  <p className="py-6 text-center text-xs text-ink-subtle">
                    Không có công việc nào
                  </p>
                ) : (
                  columnTasks.map((task) => (
                    <div
                      key={task.id}
                      className="rounded-lg bg-white p-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
                    >
                      <p className="text-sm font-medium leading-snug text-ink">{task.title}</p>
                      <p className="mt-2 text-xs text-ink-muted">
                        {task.assignee} · <span className="font-mono">{task.tool}</span>
                      </p>
                      <p className="mt-1 text-[11px] text-ink-subtle tabular-nums">
                        Hạn: <span className="font-mono">{task.dueDate}</span> · <span className="font-mono">{task.deliverable}</span>
                      </p>
                      <div className="mt-3 flex items-center justify-end gap-1.5 border-t border-rule pt-2.5">
                        <button
                          type="button"
                          disabled={colIdx === 0}
                          onClick={() => onMoveTask(task.id, -1)}
                          aria-label={`Chuyển "${task.title}" về cột trước`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-rule text-ink-muted transition-colors hover:border-forest hover:text-forest disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                        >
                          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          disabled={colIdx === KANBAN_COLUMNS.length - 1}
                          onClick={() => onMoveTask(task.id, 1)}
                          aria-label={`Chuyển "${task.title}" sang cột tiếp theo`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-rule text-ink-muted transition-colors hover:border-forest hover:text-forest disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                        >
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ----------------------------- BÀI 5: AI Content Showcase ----------------------------- */

function ContentShowcaseArtifact() {
  const [tab, setTab] = useState<'product' | 'process'>('product');

  return (
    <div className="rounded-xl border border-rule bg-white p-5 sm:p-7">
      <div className="flex flex-col gap-3 border-b border-rule pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs text-forest font-medium">{AI_CONTENT_SHOWCASE.format}</p>
          <h3 className="mt-1 font-serif text-xl font-medium text-ink">
            {AI_CONTENT_SHOWCASE.title}
          </h3>
        </div>
        <div className="inline-flex items-center gap-1 rounded-lg bg-linen p-1 w-fit shrink-0">
          <button
            type="button"
            onClick={() => setTab('product')}
            className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
              tab === 'product' ? 'bg-white text-ink shadow-xs' : 'text-ink-muted hover:text-ink'
            }`}
          >
            Sản phẩm hoàn thiện
          </button>
          <button
            type="button"
            onClick={() => setTab('process')}
            className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
              tab === 'process' ? 'bg-white text-ink shadow-xs' : 'text-ink-muted hover:text-ink'
            }`}
          >
            Quy trình &amp; Prompt
          </button>
        </div>
      </div>

      {tab === 'product' ? (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {AI_CONTENT_SHOWCASE.sections.map((sec) => (
            <article key={sec.index} className="rounded-lg bg-paper p-5">
              <span className="font-mono text-xs font-medium text-forest tabular-nums">
                {sec.index}.
              </span>
              <h4 className="mt-2 font-serif text-lg font-medium leading-snug text-ink">
                {sec.heading}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{sec.body}</p>
            </article>
          ))}
          <div className="flex flex-col justify-center rounded-lg bg-sage-soft p-5 text-sm leading-relaxed text-ink">
            <p className="text-xs font-semibold text-forest">Ghi chú minh bạch</p>
            <p className="mt-2 text-ink-muted">{AI_CONTENT_SHOWCASE.aiRole}</p>
          </div>
        </div>
      ) : (
        <div className="mt-6 space-y-5">
          <div>
            <h4 className="font-serif text-base font-medium text-ink">Đối tượng độc giả</h4>
            <p className="mt-1 text-sm text-ink-muted">{AI_CONTENT_SHOWCASE.audience}</p>
          </div>
          <div>
            <h4 className="font-serif text-base font-medium text-ink">
              Câu lệnh biên tập đã sử dụng
            </h4>
            <p className="mt-2 rounded-lg bg-linen p-4 font-mono text-xs leading-relaxed text-ink">
              “{AI_CONTENT_SHOWCASE.processPrompt}”
            </p>
          </div>
          <div>
            <h4 className="font-serif text-base font-medium text-ink">
              Phân định đóng góp giữa sinh viên và AI
            </h4>
            <p className="mt-1 text-sm leading-relaxed text-ink-muted">
              {AI_CONTENT_SHOWCASE.aiRole}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

/* ----------------------------- BÀI 6: Responsible AI Charter ----------------------------- */

function ResponsibleAiArtifact({
  principles,
  onTogglePrinciple,
}: {
  principles: ResponsiblePrinciple[];
  onTogglePrinciple: (id: string) => void;
}) {
  const pledgedCount = principles.filter((p) => p.pledged).length;

  return (
    <div className="rounded-xl border border-rule bg-white p-5 sm:p-7">
      <div className="flex flex-col gap-2 border-b border-rule pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h3 className="font-serif text-xl font-medium text-ink">
            Bộ 6 nguyên tắc cá nhân về sử dụng AI có trách nhiệm
          </h3>
          <p className="mt-1 text-xs text-ink-muted">
            Đánh dấu từng nguyên tắc để xác nhận cam kết thực hành trong học tập và nghiên cứu.
          </p>
        </div>
        <span className="text-xs font-medium text-forest tabular-nums shrink-0">
          Đã cam kết <span className="font-mono">{pledgedCount}/{principles.length}</span>
        </span>
      </div>

      <div className="mt-4 divide-y divide-rule">
        {principles.map((principle) => (
          <label
            key={principle.id}
            className="flex cursor-pointer items-start gap-4 py-4 transition-colors hover:bg-paper/70 -mx-2 px-2 rounded-md"
          >
            <input
              type="checkbox"
              checked={principle.pledged}
              onChange={() => onTogglePrinciple(principle.id)}
              className="mt-1 h-4 w-4 shrink-0 rounded border-rule accent-forest cursor-pointer"
            />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline gap-2">
                <span className="font-mono text-xs font-medium text-forest tabular-nums">
                  {principle.number}.
                </span>
                <span className="font-serif text-lg font-medium text-ink">
                  {principle.title}
                </span>
              </div>
              <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                {principle.description}
              </p>
              <p className="mt-1.5 text-xs text-ink-subtle">
                <span className="font-medium text-ink">Hành động cụ thể: </span>
                {principle.exampleAction}
              </p>
            </div>
          </label>
        ))}
      </div>
    </div>
  );
}

/* ----------------------------- GIỮA KÌ: YouTube Video Player ----------------------------- */

function YoutubeVideoArtifact({ youtubeUrl }: { youtubeUrl: string }) {
  const activeVideoId = extractYouTubeVideoId(youtubeUrl);
  const embedUrl = activeVideoId ? buildYouTubeEmbedUrl(activeVideoId) : null;
  const watchUrl = activeVideoId ? `https://www.youtube.com/watch?v=${activeVideoId}` : null;

  return (
    <div className="overflow-hidden rounded-2xl border border-white/90 bg-white/85 shadow-[0_14px_34px_-20px_rgba(220,38,38,0.22)] backdrop-blur-md">
      <div
        aria-hidden="true"
        className="h-1.5 w-full bg-gradient-to-r from-[#dc2626] via-[#e11d48] to-[#f97316]"
      />
      <div className="space-y-5 p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-xl font-bold tracking-tight text-ink">
              Video nhóm giữa kì
            </h3>
            <p className="mt-1 text-xs text-ink-muted">
              Sản phẩm dựng video ngắn ứng dụng công nghệ số trong học tập.
            </p>
          </div>
          {watchUrl && (
            <a
              href={watchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#fca5a5] bg-[#fff5f5] px-3 py-1.5 text-xs font-semibold text-[#dc2626] transition-colors hover:bg-[#fee2e2] whitespace-nowrap shrink-0"
            >
              Mở trên YouTube
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>

        {/* Responsive 16:9 Embedded Player */}
        {embedUrl ? (
          <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-[#0e172a] shadow-[0_18px_40px_-20px_rgba(14,23,42,0.55)]">
            <iframe
              src={embedUrl}
              title="Video YouTube bài tập giữa kì"
              data-testid="youtube-embed-iframe"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="h-full w-full border-0"
            />
          </div>
        ) : (
          <div className="flex aspect-video w-full flex-col items-center justify-center gap-3 rounded-2xl border border-[#fca5a5]/70 bg-gradient-to-br from-[#fff5f5] via-[#fff1f2] to-[#fff7ed] p-6 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#dc2626] to-[#f97316] text-white shadow-md">
              <Video className="h-7 w-7" aria-hidden="true" />
            </div>
            <p className="font-display text-lg font-bold text-ink">
              Chưa đính kèm video YouTube cho bài giữa kì
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

/* ----------------------------- Switcher Export ----------------------------- */

interface ProjectArtifactProps {
  projectId: ProjectId;
  youtubeUrl?: string;
  kanbanTasks: KanbanTask[];
  principles: ResponsiblePrinciple[];
  onMoveKanbanTask: (taskId: string, direction: -1 | 1) => void;
  onTogglePrinciple: (id: string) => void;
}

export function ProjectArtifact({
  projectId,
  youtubeUrl = '',
  kanbanTasks,
  principles,
  onMoveKanbanTask,
  onTogglePrinciple,
}: ProjectArtifactProps) {
  switch (projectId) {
    case 'bai-1':
      return <FolderTreeArtifact />;
    case 'bai-2':
      return <CraapArtifact />;
    case 'bai-3':
      return <PromptComparatorArtifact />;
    case 'bai-4':
      return <KanbanArtifact tasks={kanbanTasks} onMoveTask={onMoveKanbanTask} />;
    case 'bai-5':
      return <ContentShowcaseArtifact />;
    case 'bai-6':
      return (
        <ResponsibleAiArtifact
          principles={principles}
          onTogglePrinciple={onTogglePrinciple}
        />
      );
    case 'giua-ki':
      return <YoutubeVideoArtifact youtubeUrl={youtubeUrl} />;
  }
}
