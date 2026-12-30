import { X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { ProfileData, ReflectionData } from '../types/portfolio';

interface EditDrawerProps {
  open: boolean;
  profile: ProfileData;
  reflection: ReflectionData;
  onClose: () => void;
  onSave: (profile: ProfileData, reflection: ReflectionData) => void;
}

export function EditDrawer({
  open,
  profile,
  reflection,
  onClose,
  onSave,
}: EditDrawerProps) {
  const [activeTab, setActiveTab] = useState<'profile' | 'goals' | 'reflection'>('profile');
  const [draftProfile, setDraftProfile] = useState<ProfileData>(profile);
  const [draftReflection, setDraftReflection] = useState<ReflectionData>(reflection);
  const [learningText, setLearningText] = useState(profile.learningGoals.join('\n'));
  const [portfolioText, setPortfolioText] = useState(profile.portfolioGoals.join('\n'));
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setDraftProfile(profile);
      setDraftReflection(reflection);
      setLearningText(profile.learningGoals.join('\n'));
      setPortfolioText(profile.portfolioGoals.join('\n'));
      setError(null);
    }
  }, [open, profile, reflection]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftProfile.fullName.trim()) {
      setActiveTab('profile');
      setError('Vui lòng nhập họ và tên hoặc tên hiển thị.');
      return;
    }
    if (!draftProfile.heroTitle.trim()) {
      setActiveTab('profile');
      setError('Vui lòng nhập tiêu đề chính cho Trang chủ.');
      return;
    }

    const learningGoals = learningText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);
    const portfolioGoals = portfolioText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    onSave(
      {
        ...draftProfile,
        fullName: draftProfile.fullName.trim(),
        studentId: draftProfile.studentId.trim(),
        email: draftProfile.email.trim(),
        heroTitle: draftProfile.heroTitle.trim(),
        learningGoals: learningGoals.length > 0 ? learningGoals : profile.learningGoals,
        portfolioGoals: portfolioGoals.length > 0 ? portfolioGoals : profile.portfolioGoals,
      },
      draftReflection
    );
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-ink/35 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-drawer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex h-full w-full max-w-lg flex-col bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-rule px-6 py-4">
          <div>
            <h2 id="edit-drawer-title" className="font-serif text-xl font-medium text-ink">
              Chỉnh sửa hồ sơ
            </h2>
            <p className="text-xs text-ink-subtle mt-0.5">
              Dữ liệu được lưu tự động trên trình duyệt của bạn.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng bảng chỉnh sửa"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-rule text-ink-muted hover:text-ink cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Drawer Tabs */}
        <div className="border-b border-rule px-6 py-3">
          <div className="inline-flex items-center gap-1 rounded-lg bg-linen p-1">
            {(
              [
                { id: 'profile', label: 'Thông tin chung' },
                { id: 'goals', label: 'Mục tiêu' },
                { id: 'reflection', label: 'Tổng kết' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-white text-ink shadow-xs'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-1 flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
            {error && (
              <p
                role="alert"
                className="rounded-md bg-amber-bg px-3 py-2 text-xs font-medium text-amber-text"
              >
                {error}
              </p>
            )}

            {activeTab === 'profile' && (
              <>
                <Field label="Họ và tên" htmlFor="edit-fullName">
                  <input
                    id="edit-fullName"
                    type="text"
                    value={draftProfile.fullName}
                    onChange={(e) =>
                      setDraftProfile((p) => ({ ...p, fullName: e.target.value }))
                    }
                    className={inputClass}
                  />
                </Field>

                <div className="grid grid-cols-2 gap-3">
                  <Field label="Mã số sinh viên" htmlFor="edit-studentId">
                    <input
                      id="edit-studentId"
                      type="text"
                      value={draftProfile.studentId}
                      onChange={(e) =>
                        setDraftProfile((p) => ({ ...p, studentId: e.target.value }))
                      }
                      className={inputClass}
                    />
                  </Field>
                  <Field label="Lớp / Khóa" htmlFor="edit-className">
                    <input
                      id="edit-className"
                      type="text"
                      value={draftProfile.className}
                      onChange={(e) =>
                        setDraftProfile((p) => ({ ...p, className: e.target.value }))
                      }
                      className={inputClass}
                    />
                  </Field>
                </div>

                <Field label="Trường" htmlFor="edit-university">
                  <input
                    id="edit-university"
                    type="text"
                    value={draftProfile.university}
                    onChange={(e) =>
                      setDraftProfile((p) => ({ ...p, university: e.target.value }))
                    }
                    className={inputClass}
                  />
                </Field>

                <div className="grid grid-cols-2 gap-3">
                  <Field label="Khoa" htmlFor="edit-faculty">
                    <input
                      id="edit-faculty"
                      type="text"
                      value={draftProfile.faculty}
                      onChange={(e) =>
                        setDraftProfile((p) => ({ ...p, faculty: e.target.value }))
                      }
                      className={inputClass}
                    />
                  </Field>
                  <Field label="Email" htmlFor="edit-email">
                    <input
                      id="edit-email"
                      type="email"
                      value={draftProfile.email}
                      onChange={(e) =>
                        setDraftProfile((p) => ({ ...p, email: e.target.value }))
                      }
                      className={inputClass}
                    />
                  </Field>
                </div>

                <Field label="Tiêu đề chính Trang chủ" htmlFor="edit-heroTitle">
                  <input
                    id="edit-heroTitle"
                    type="text"
                    value={draftProfile.heroTitle}
                    onChange={(e) =>
                      setDraftProfile((p) => ({ ...p, heroTitle: e.target.value }))
                    }
                    className={inputClass}
                  />
                </Field>

                <Field label="Lời giới thiệu bản thân" htmlFor="edit-bio">
                  <textarea
                    id="edit-bio"
                    rows={4}
                    value={draftProfile.bio}
                    onChange={(e) => setDraftProfile((p) => ({ ...p, bio: e.target.value }))}
                    className={textareaClass}
                  />
                </Field>
              </>
            )}

            {activeTab === 'goals' && (
              <>
                <Field
                  label="Mục tiêu học tập (mỗi dòng 1 ý)"
                  htmlFor="edit-learningGoals"
                >
                  <textarea
                    id="edit-learningGoals"
                    rows={6}
                    value={learningText}
                    onChange={(e) => setLearningText(e.target.value)}
                    className={textareaClass}
                  />
                </Field>

                <Field
                  label="Mục tiêu của Portfolio này (mỗi dòng 1 ý)"
                  htmlFor="edit-portfolioGoals"
                >
                  <textarea
                    id="edit-portfolioGoals"
                    rows={6}
                    value={portfolioText}
                    onChange={(e) => setPortfolioText(e.target.value)}
                    className={textareaClass}
                  />
                </Field>
              </>
            )}

            {activeTab === 'reflection' && (
              <>
                <Field label="Điều tâm đắc nhất" htmlFor="edit-highlights">
                  <textarea
                    id="edit-highlights"
                    rows={4}
                    value={draftReflection.highlights}
                    onChange={(e) =>
                      setDraftReflection((r) => ({ ...r, highlights: e.target.value }))
                    }
                    className={textareaClass}
                  />
                </Field>
                <Field label="Khó khăn & cách vượt qua" htmlFor="edit-challenges">
                  <textarea
                    id="edit-challenges"
                    rows={4}
                    value={draftReflection.challenges}
                    onChange={(e) =>
                      setDraftReflection((r) => ({ ...r, challenges: e.target.value }))
                    }
                    className={textareaClass}
                  />
                </Field>
                <Field label="Định hướng tương lai" htmlFor="edit-futureVision">
                  <textarea
                    id="edit-futureVision"
                    rows={4}
                    value={draftReflection.futureVision}
                    onChange={(e) =>
                      setDraftReflection((r) => ({ ...r, futureVision: e.target.value }))
                    }
                    className={textareaClass}
                  />
                </Field>
              </>
            )}
          </div>

          <div className="flex items-center justify-end gap-3 border-t border-rule bg-paper px-6 py-4">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[40px] rounded-md border border-rule bg-white px-4 py-2 text-xs font-medium text-ink hover:border-ink cursor-pointer"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="min-h-[40px] rounded-md bg-forest px-5 py-2 text-xs font-semibold text-white hover:bg-forest-hover cursor-pointer"
            >
              Lưu thay đổi
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const inputClass =
  'mt-1.5 min-h-[40px] w-full rounded-md border border-rule bg-paper px-3 text-sm text-ink focus:border-forest focus:outline-none';
const textareaClass =
  'mt-1.5 w-full rounded-md border border-rule bg-paper px-3 py-2.5 text-sm leading-relaxed text-ink focus:border-forest focus:outline-none resize-y';

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="block text-xs font-medium text-ink">
        {label}
      </label>
      {children}
    </div>
  );
}
