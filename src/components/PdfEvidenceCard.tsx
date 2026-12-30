import {
  Download,
  FileText,
  Maximize2,
  Minimize2,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfjsWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { EvidencePdfMeta, ProjectId } from '../types/portfolio';
import { loadProjectPdf } from '../utils/pdfStorage';
import { formatFileSize } from '../utils/portfolioLogic';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorkerUrl;

interface PdfEvidenceCardProps {
  projectId: ProjectId;
  projectTitle: string;
  evidencePdf?: EvidencePdfMeta | null;
}

interface PdfCanvasStackProps {
  pdfDoc: pdfjsLib.PDFDocumentProxy;
  scale: number;
  containerClassName: string;
  onPageChange?: (page: number) => void;
}

function PdfCanvasStack({
  pdfDoc,
  scale,
  containerClassName,
  onPageChange,
}: PdfCanvasStackProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const canvasRefs = useRef<(HTMLCanvasElement | null)[]>([]);
  const [rendering, setRendering] = useState(false);

  const pageCount = pdfDoc.numPages;

  useEffect(() => {
    let cancelled = false;
    const renderTasks: pdfjsLib.RenderTask[] = [];

    const renderAllPages = async () => {
      setRendering(true);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const wrapperWidth = scrollRef.current
        ? Math.max(240, scrollRef.current.clientWidth - 28)
        : 460;

      try {
        for (let pageNum = 1; pageNum <= pageCount; pageNum += 1) {
          if (cancelled) break;
          const canvas = canvasRefs.current[pageNum - 1];
          if (!canvas) continue;
          const page = await pdfDoc.getPage(pageNum);
          if (cancelled) break;

          const baseViewport = page.getViewport({ scale: 1 });
          const fitScale = (wrapperWidth / baseViewport.width) * scale;
          const viewport = page.getViewport({ scale: fitScale });

          canvas.width = Math.floor(viewport.width * dpr);
          canvas.height = Math.floor(viewport.height * dpr);
          canvas.style.width = `${Math.floor(viewport.width)}px`;
          canvas.style.height = `${Math.floor(viewport.height)}px`;

          const ctx = canvas.getContext('2d');
          if (!ctx) continue;
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

          const task = page.render({ canvas, canvasContext: ctx, viewport });
          renderTasks.push(task);
          await task.promise;
        }
      } catch (err) {
        if (!cancelled && (err as { name?: string })?.name !== 'RenderingCancelledException') {
          console.error('PDF render error:', err);
        }
      } finally {
        if (!cancelled) setRendering(false);
      }
    };

    void renderAllPages();

    return () => {
      cancelled = true;
      for (const task of renderTasks) {
        try {
          task.cancel();
        } catch {
          // Ignore already completed render tasks
        }
      }
    };
  }, [pdfDoc, pageCount, scale]);

  const handleScroll = useCallback(() => {
    if (!onPageChange || !scrollRef.current) return;
    const container = scrollRef.current;
    const probeY = container.scrollTop + 80;
    let activePage = 1;
    for (let i = 0; i < pageCount; i += 1) {
      const el = canvasRefs.current[i];
      if (!el) continue;
      if (el.offsetTop <= probeY) {
        activePage = i + 1;
      } else {
        break;
      }
    }
    onPageChange(activePage);
  }, [onPageChange, pageCount]);

  return (
    <div
      ref={scrollRef}
      onScroll={handleScroll}
      data-testid="pdf-scroll-container"
      tabIndex={0}
      aria-label="Khung xem tài liệu PDF có thể cuộn"
      className={`relative overflow-y-auto overflow-x-auto bg-slate-200/80 p-3.5 focus-visible:outline-2 focus-visible:outline-forest ${containerClassName}`}
    >
      {rendering && (
        <div className="mb-2 text-center text-xs font-medium text-ink-muted">
          Đang hiển thị các trang PDF...
        </div>
      )}
      <div className="mx-auto flex flex-col items-center gap-3.5">
        {Array.from({ length: pageCount }, (_, idx) => (
          <div
            key={idx + 1}
            className="overflow-hidden rounded-lg bg-white shadow-[0_6px_18px_-8px_rgba(15,23,42,0.28)]"
          >
            <canvas
              ref={(el) => {
                canvasRefs.current[idx] = el;
              }}
              data-page={idx + 1}
              aria-label={`Trang ${idx + 1} trên ${pageCount}`}
              className="block"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function PdfEvidenceCard({
  projectId,
  projectTitle,
  evidencePdf,
}: PdfEvidenceCardProps) {
  const loadingTaskRef = useRef<pdfjsLib.PDFDocumentLoadingTask | null>(null);
  const [pdfDoc, setPdfDoc] = useState<pdfjsLib.PDFDocumentProxy | null>(null);
  const [pdfBlobUrl, setPdfBlobUrl] = useState<string | null>(null);
  const [meta, setMeta] = useState<EvidencePdfMeta | null>(evidencePdf ?? null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [modalPage, setModalPage] = useState(1);
  const [scale, setScale] = useState(1);
  const [expanded, setExpanded] = useState(false);

  const destroyCurrentTask = useCallback(() => {
    const task = loadingTaskRef.current;
    loadingTaskRef.current = null;
    if (task) {
      void task.destroy().catch(() => {
        // Ignore teardown errors
      });
    }
  }, []);

  const loadFromBlob = useCallback(async (blob: Blob) => {
    const buffer = await blob.arrayBuffer();
    const loadingTask = pdfjsLib.getDocument({ data: buffer });
    const doc = await loadingTask.promise;
    return { loadingTask, doc };
  }, []);

  // Load bundled static PDF URL (or fallback to IndexedDB) when switching projects
  useEffect(() => {
    let cancelled = false;
    let objectUrl: string | null = null;

    setError(null);
    setCurrentPage(1);
    setScale(1);
    setExpanded(false);
    setMeta(evidencePdf ?? null);

    const hydrate = async () => {
      setLoading(true);
      try {
        let buffer: ArrayBuffer | null = null;
        let nextDownloadUrl: string | null = null;
        let nextMeta: EvidencePdfMeta | null = evidencePdf ?? null;

        if (evidencePdf?.url) {
          const response = await fetch(evidencePdf.url);
          if (!response.ok) {
            throw new Error(`Không thể tải tệp PDF (${response.status}).`);
          }
          buffer = await response.arrayBuffer();
          nextDownloadUrl = evidencePdf.url;
        } else {
          const record = await loadProjectPdf(projectId);
          if (cancelled) return;
          if (record) {
            buffer = await record.blob.arrayBuffer();
            objectUrl = URL.createObjectURL(record.blob);
            nextDownloadUrl = objectUrl;
            nextMeta = {
              name: record.name,
              size: record.size,
              updatedAt: record.updatedAt,
            };
          }
        }

        if (cancelled) return;
        if (!buffer) {
          destroyCurrentTask();
          setPdfDoc(null);
          setPdfBlobUrl(null);
          return;
        }

        const loadingTask = pdfjsLib.getDocument({ data: buffer });
        const doc = await loadingTask.promise;
        if (cancelled) {
          void loadingTask.destroy().catch(() => {});
          return;
        }
        destroyCurrentTask();
        loadingTaskRef.current = loadingTask;
        setPdfDoc(doc);
        setPdfBlobUrl(nextDownloadUrl);
        if (nextMeta) setMeta(nextMeta);
      } catch {
        if (!cancelled) {
          setError('Không thể mở tệp PDF đính kèm. Bạn có thể thử tải lại trang.');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    void hydrate();

    return () => {
      cancelled = true;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
      destroyCurrentTask();
    };
  }, [projectId, evidencePdf?.url, evidencePdf?.name, evidencePdf?.size, evidencePdf?.updatedAt, destroyCurrentTask, loadFromBlob]);

  // Close fullscreen modal on Escape
  useEffect(() => {
    if (!expanded) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExpanded(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [expanded]);

  const totalPages = pdfDoc?.numPages ?? 0;

  return (
    <div className="flex flex-col justify-between rounded-2xl border border-white/90 bg-white/85 p-6 shadow-[0_14px_34px_-20px_rgba(14,23,42,0.24)] backdrop-blur-md">
      <div>
        <div>
          <h2 className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
            Tệp PDF bài nộp
          </h2>
          <p className="mt-1 text-sm text-ink-muted">
            Mở xem trực tiếp và cuộn qua từng trang ngay trong khung này.
          </p>
        </div>

        {error && (
          <p role="alert" className="mt-3 text-xs font-medium text-red-700">
            {error}
          </p>
        )}

        {loading && !pdfDoc ? (
          <div className="mt-4 flex flex-col items-center justify-center rounded-xl border border-rule bg-paper/70 px-4 py-12 text-center">
            <p className="text-xs font-medium text-ink-muted">Đang tải tài liệu PDF...</p>
          </div>
        ) : pdfDoc && meta ? (
          <div className="mt-4 overflow-hidden rounded-xl border border-rule bg-white">
            {/* Compact viewer toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule bg-linen/70 px-3 py-2">
              <div className="flex min-w-0 items-center gap-2">
                <FileText className="h-4 w-4 shrink-0 text-[#e11d48]" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-ink max-w-[220px] sm:max-w-[460px]">
                    {meta.name}
                  </p>
                  <p className="text-[11px] text-ink-subtle tabular-nums">
                    {formatFileSize(meta.size)}
                    <span aria-hidden="true" className="mx-1.5">·</span>
                    Trang {currentPage}/{totalPages}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => setScale((s) => Math.max(0.75, +(s - 0.15).toFixed(2)))}
                  aria-label="Thu nhỏ PDF"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-rule bg-white text-ink-muted hover:text-ink cursor-pointer"
                >
                  <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <span className="min-w-[38px] text-center font-mono text-[11px] font-medium text-ink tabular-nums">
                  {Math.round(scale * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() => setScale((s) => Math.min(2, +(s + 0.15).toFixed(2)))}
                  aria-label="Phóng to PDF"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-rule bg-white text-ink-muted hover:text-ink cursor-pointer"
                >
                  <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setModalPage(1);
                    setExpanded(true);
                  }}
                  aria-label="Mở rộng toàn màn hình để đọc PDF"
                  className="ml-1 inline-flex h-7 w-7 items-center justify-center rounded-md border border-rule bg-white text-ink-muted hover:border-[#2563eb] hover:text-[#2563eb] cursor-pointer"
                >
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Inline scrollable multi-page PDF viewer */}
            <PdfCanvasStack
              pdfDoc={pdfDoc}
              scale={scale}
              containerClassName="h-[620px] sm:h-[720px]"
              onPageChange={setCurrentPage}
            />

            {/* Footer actions */}
            {pdfBlobUrl && (
              <div className="flex items-center justify-start border-t border-rule bg-white px-3 py-2 text-xs">
                <a
                  href={pdfBlobUrl}
                  download={meta.name}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#1d4ed8] hover:underline"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  Tải PDF về máy
                </a>
              </div>
            )}
          </div>
        ) : (
          <div className="mt-4 flex flex-col items-center justify-center gap-2.5 rounded-xl border border-rule bg-paper/70 px-5 py-10 text-center">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#eff6ff] to-[#ffe4e6] text-[#e11d48]">
              <FileText className="h-5 w-5" aria-hidden="true" />
            </div>
            <p className="text-xs font-medium text-ink-muted">
              Chưa đính kèm tài liệu PDF cho bài tập này.
            </p>
          </div>
        )}
      </div>

      {/* Fullscreen scrollable reader modal portaled to body */}
      {expanded &&
        pdfDoc &&
        meta &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Xem PDF: ${meta.name}`}
            className="fixed inset-0 z-50 flex flex-col bg-slate-900/75 p-3 backdrop-blur-xs sm:p-6"
            onClick={(e) => {
              if (e.target === e.currentTarget) setExpanded(false);
            }}
          >
            <div className="mx-auto flex h-full w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule bg-white px-4 py-3 sm:px-5">
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-bold text-ink sm:text-base">
                    {meta.name}
                  </p>
                  <p className="text-xs text-ink-subtle tabular-nums">
                    {projectTitle}
                    <span aria-hidden="true" className="mx-1.5">·</span>
                    Trang {modalPage}/{totalPages}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setScale((s) => Math.max(0.75, +(s - 0.15).toFixed(2)))}
                    aria-label="Thu nhỏ PDF"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-rule bg-paper text-ink-muted hover:text-ink cursor-pointer"
                  >
                    <ZoomOut className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <span className="min-w-[44px] text-center font-mono text-xs font-medium text-ink tabular-nums">
                    {Math.round(scale * 100)}%
                  </span>
                  <button
                    type="button"
                    onClick={() => setScale((s) => Math.min(2, +(s + 0.15).toFixed(2)))}
                    aria-label="Phóng to PDF"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-rule bg-paper text-ink-muted hover:text-ink cursor-pointer"
                  >
                    <ZoomIn className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setExpanded(false)}
                    aria-label="Thu gọn khung xem PDF"
                    className="ml-1 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-rule bg-paper text-ink-muted hover:text-ink cursor-pointer"
                  >
                    <Minimize2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setExpanded(false)}
                    aria-label="Đóng trình xem PDF"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-ink text-white hover:opacity-90 cursor-pointer"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <PdfCanvasStack
                pdfDoc={pdfDoc}
                scale={scale}
                containerClassName="flex-1"
                onPageChange={setModalPage}
              />
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
