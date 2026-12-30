import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import type { NavSection } from '../types/portfolio';
import { buildHashRoute } from '../utils/portfolioLogic';

interface NavbarProps {
  activeSection: NavSection;
  onNavigate: (section: NavSection) => void;
}

const NAV_ITEMS: { id: NavSection; label: string }[] = [
  { id: 'home', label: 'Trang chủ' },
  { id: 'about', label: 'Giới thiệu' },
  { id: 'projects', label: 'Dự án' },
  { id: 'summary', label: 'Tổng kết' },
];

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (section: NavSection) => {
    setMobileMenuOpen(false);
    onNavigate(section);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/70 bg-white/78 backdrop-blur-xl shadow-[0_4px_24px_-12px_rgba(37,99,235,0.18)]">
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-[#2563eb] via-[#06b6d4] via-50% to-[#e11d48]"
      />
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: University logo and wordmark */}
        <a
          href={buildHashRoute('home')}
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="inline-flex items-center gap-2.5 font-display text-xl font-bold tracking-tight text-ink whitespace-nowrap shrink-0 transition-colors hover:text-forest"
        >
          <img
            src="/assets/aistudio/Logo_Tr__ng___i_h_c_Khoa_h_c_T__nhi_n____i_h_c_Qu_c_gia_H__N_i.svg_774a2b4f.png"
            alt="Logo Trường Đại học Khoa học Tự nhiên — ĐHQGHN"
            referrerPolicy="no-referrer"
            className="h-9 w-9 shrink-0 object-contain"
          />
          <span>Digital Portfolio</span>
        </a>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav aria-label="Điều hướng chính" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={buildHashRoute(item.id)}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive ? 'text-[#1d4ed8]' : 'text-ink-muted hover:text-ink'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-[2px] h-[2px] rounded-full bg-gradient-to-r from-[#2563eb] to-[#7c3aed] transition-opacity duration-150 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Mobile menu button */}
        <div className="flex items-center gap-2 shrink-0 md:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-rule bg-white text-ink cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Điều hướng di động"
          className="border-t border-rule bg-white px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={buildHashRoute(item.id)}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-sage-soft text-forest'
                      : 'text-ink-muted hover:bg-linen hover:text-ink'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
