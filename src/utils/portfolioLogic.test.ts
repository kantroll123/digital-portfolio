import test from 'node:test';
import assert from 'node:assert/strict';
import { CRAAP_SOURCES_DATA, SEED_PORTFOLIO_STATE } from '../data/seedPortfolio';
import {
  buildHashRoute,
  buildYouTubeEmbedUrl,
  calculateCompletionStats,
  calculateCraapScore,
  extractYouTubeVideoId,
  filterProjects,
  formatFileSize,
  getInitials,
  isSafeExternalUrl,
  normalizeVietnamese,
  parseHashRoute,
  sortCraapSources,
  validateAcademicFileName,
  validateImportedState,
  validatePdfFile,
} from './portfolioLogic';

test('normalizeVietnamese removes diacritics and handles đ/Đ', () => {
  assert.equal(normalizeVietnamese('Đánh giá thông tin học thuật'), 'danh gia thong tin hoc thuat');
  assert.equal(normalizeVietnamese('  Thư mục & Tệp tin  '), 'thu muc & tep tin');
});

test('filterProjects supports category, completion status, and diacritic-free search', () => {
  const byCategory = filterProjects(SEED_PORTFOLIO_STATE.projects, {
    category: 'ai-skills',
    status: 'all',
    query: '',
  });
  assert.deepEqual(
    byCategory.map((p) => p.id),
    ['bai-3', 'bai-5']
  );

  const byCategoryLabel = filterProjects(SEED_PORTFOLIO_STATE.projects, {
    category: 'all',
    status: 'all',
    query: 'dao duc',
  });
  assert.deepEqual(
    byCategoryLabel.map((p) => p.id),
    ['bai-4', 'bai-6', 'giua-ki']
  );

  const bySpecificQuery = filterProjects(SEED_PORTFOLIO_STATE.projects, {
    category: 'all',
    status: 'all',
    query: 'liem chinh',
  });
  assert.deepEqual(
    bySpecificQuery.map((p) => p.id),
    ['bai-6']
  );

  const byVideoQuery = filterProjects(SEED_PORTFOLIO_STATE.projects, {
    category: 'all',
    status: 'all',
    query: 'video ngan',
  });
  assert.deepEqual(
    byVideoQuery.map((p) => p.id),
    ['giua-ki']
  );

  const inProgressOnly = filterProjects(SEED_PORTFOLIO_STATE.projects, {
    category: 'all',
    status: 'in-progress',
    query: '',
  });
  assert.deepEqual(
    inProgressOnly.map((p) => p.id),
    ['giua-ki']
  );
});

test('calculateCompletionStats computes accurate project and checklist counts', () => {
  const stats = calculateCompletionStats(
    SEED_PORTFOLIO_STATE.projects,
    SEED_PORTFOLIO_STATE.checklist
  );
  assert.equal(stats.completedProjects, 6);
  assert.equal(stats.totalProjects, 7);
  assert.equal(stats.projectPercent, 86);
  assert.equal(stats.checkedItems, 5);
  assert.equal(stats.totalItems, 6);
  assert.equal(stats.checklistPercent, 83);
});

test('validateAcademicFileName accepts valid naming convention and flags issues', () => {
  const valid = validateAcademicFileName('2026-10-12_CNSAI_Bai1_CayThuMuc_v2.pdf');
  assert.equal(valid.valid, true);
  assert.equal(valid.score, 5);

  const invalid = validateAcademicFileName('bài tập cuối kỳ mới.exe');
  assert.equal(invalid.valid, false);
  assert.equal(invalid.rules[0].passed, false); // date prefix
  assert.equal(invalid.rules[1].passed, false); // spaces
  assert.equal(invalid.rules[2].passed, false); // diacritics
  assert.equal(invalid.rules[3].passed, false); // version
  assert.equal(invalid.rules[4].passed, false); // extension
});

test('calculateCraapScore and sortCraapSources rank highest quality sources first', () => {
  const sorted = sortCraapSources(CRAAP_SOURCES_DATA, 'score');
  assert.equal(calculateCraapScore(sorted[0]), 25);
  assert.ok(calculateCraapScore(sorted[0]) > calculateCraapScore(sorted[sorted.length - 1]));
  assert.equal(sorted[sorted.length - 1].verdict, 'Cần kiểm chứng');
});

test('isSafeExternalUrl permits empty and http/https while rejecting javascript URLs', () => {
  assert.equal(isSafeExternalUrl(''), true);
  assert.equal(isSafeExternalUrl('https://drive.google.com/file/d/123'), true);
  assert.equal(isSafeExternalUrl('http://example.edu.vn/bai-nop'), true);
  assert.equal(isSafeExternalUrl('javascript:alert(1)'), false);
  assert.equal(isSafeExternalUrl('not a url'), false);
});

test('hash routing parses and builds valid routes including project detail pages', () => {
  assert.deepEqual(parseHashRoute(''), { section: 'home', projectId: null });
  assert.deepEqual(parseHashRoute('#/gioi-thieu'), { section: 'about', projectId: null });
  assert.deepEqual(parseHashRoute('#/du-an/bai-4'), { section: 'projects', projectId: 'bai-4' });
  assert.deepEqual(parseHashRoute('#/du-an/khong-ton-tai'), { section: 'projects', projectId: null });
  assert.deepEqual(parseHashRoute('#/tong-ket'), { section: 'summary', projectId: null });
  assert.equal(buildHashRoute('projects', 'bai-2'), '#/du-an/bai-2');
});

test('getInitials handles multi-word Vietnamese names cleanly', () => {
  assert.equal(getInitials('Nguyễn Minh Anh'), 'NA');
  assert.equal(getInitials('Sinh viên ĐHKHTN'), 'SĐ');
  assert.equal(getInitials(''), 'HS');
});

test('validateImportedState validates structure strictly', () => {
  assert.ok(validateImportedState(SEED_PORTFOLIO_STATE));
  assert.equal(validateImportedState(null), null);
  assert.equal(validateImportedState({ profile: {}, projects: [] }), null);
});

test('validatePdfFile validates PDF type, extension, empty files, and size cap', () => {
  assert.deepEqual(
    validatePdfFile({ name: 'baocao.pdf', type: 'application/pdf', size: 1024 }),
    { ok: true }
  );
  assert.deepEqual(
    validatePdfFile({ name: 'baocao.PDF', type: '', size: 2048 }),
    { ok: true }
  );
  assert.equal(
    validatePdfFile({ name: 'anh.png', type: 'image/png', size: 1024 }).ok,
    false
  );
  assert.equal(
    validatePdfFile({ name: 'rong.pdf', type: 'application/pdf', size: 0 }).ok,
    false
  );
  assert.equal(
    validatePdfFile({ name: 'qua_nang.pdf', type: 'application/pdf', size: 26 * 1024 * 1024 }).ok,
    false
  );
});

test('formatFileSize formats bytes, KB, and MB cleanly', () => {
  assert.equal(formatFileSize(512), '512 B');
  assert.equal(formatFileSize(2048), '2.0 KB');
  assert.equal(formatFileSize(3 * 1024 * 1024), '3.00 MB');
});

test('extractYouTubeVideoId parses standard, short, Shorts, embed URLs and rejects invalid inputs', () => {
  assert.equal(extractYouTubeVideoId('https://www.youtube.com/watch?v=dQw4w9WgXcQ'), 'dQw4w9WgXcQ');
  assert.equal(extractYouTubeVideoId('https://youtu.be/dQw4w9WgXcQ?t=42'), 'dQw4w9WgXcQ');
  assert.equal(extractYouTubeVideoId('https://www.youtube.com/shorts/dQw4w9WgXcQ'), 'dQw4w9WgXcQ');
  assert.equal(extractYouTubeVideoId('https://www.youtube.com/embed/dQw4w9WgXcQ'), 'dQw4w9WgXcQ');
  assert.equal(extractYouTubeVideoId('dQw4w9WgXcQ'), 'dQw4w9WgXcQ');
  assert.equal(extractYouTubeVideoId('javascript:alert(1)'), null);
  assert.equal(extractYouTubeVideoId('https://vimeo.com/123456789'), null);
  assert.equal(
    buildYouTubeEmbedUrl('dQw4w9WgXcQ'),
    'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?rel=0'
  );
  assert.deepEqual(parseHashRoute('#/du-an/giua-ki'), {
    section: 'projects',
    projectId: 'giua-ki',
  });
});
