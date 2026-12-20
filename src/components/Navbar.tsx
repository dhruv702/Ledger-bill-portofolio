import React, { useState } from 'react';
import { Download, LayoutGrid, Menu, Moon, ReceiptText, Sun, X } from 'lucide-react';
import {
  APK_DOWNLOAD_URL,
  NAV_LINKS,
  THEME_PALETTES,
  type ThemeMode,
  type ThemePaletteId,
} from '../data/constants';

interface NavbarProps {
  palette: ThemePaletteId;
  onPaletteChange: (palette: ThemePaletteId) => void;
  mode: ThemeMode;
  onToggleMode: () => void;
  onOpenWebApp: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  palette,
  onPaletteChange,
  mode,
  onToggleMode,
  onOpenWebApp,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-50 border-b backdrop-blur-xl transition-colors duration-300"
      style={{
        backgroundColor: 'var(--bg-glass)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <a href="#" className="flex shrink-0 items-center gap-2.5 group">
          <div
            className="flex h-9 w-9 items-center justify-center rounded-xl shadow-sm transition-transform group-hover:scale-105"
            style={{
              backgroundColor: 'var(--accent)',
              color: 'var(--accent-on)',
              boxShadow: '0 8px 20px -6px var(--accent-glow)',
            }}
          >
            <ReceiptText className="h-5 w-5" />
          </div>
          <div className="flex items-center gap-2">
            <span className="font-heading text-lg font-extrabold tracking-tight">
              LedgerBill
            </span>
            <span
              className="rounded-full border px-2 py-0.5 font-mono text-[11px] font-semibold"
              style={{
                backgroundColor: 'var(--accent-soft)',
                borderColor: 'var(--accent-border)',
                color: 'var(--accent)',
              }}
            >
              v1.0
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-6 xl:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium transition-colors hover:opacity-100"
              style={{ color: 'var(--text-secondary)' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--text-primary)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--text-secondary)';
              }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Theme Switcher + CTA */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Interactive Theme Palette Pill Switcher */}
          <div
            className="hidden items-center gap-1 rounded-full border p-1 md:flex"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
            }}
            title="Live Material You Theme Switcher (mirrors 32 in-app palettes)"
          >
            {THEME_PALETTES.map((item) => {
              const active = palette === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onPaletteChange(item.id)}
                  aria-label={`Switch theme to ${item.name}`}
                  className="flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium transition-all cursor-pointer"
                  style={{
                    backgroundColor: active ? 'var(--accent-soft)' : 'transparent',
                    color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
                    boxShadow: active ? 'inset 0 0 0 1px var(--accent-border)' : 'none',
                  }}
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full border"
                    style={{
                      borderColor: 'var(--border-strong)',
                      background: `linear-gradient(135deg, ${item.swatch} 50%, ${item.secondarySwatch} 50%)`,
                    }}
                  />
                  <span className="hidden lg:inline">{item.name}</span>
                </button>
              );
            })}
          </div>

          {/* Light / Dark Mode Toggle */}
          <button
            type="button"
            onClick={onToggleMode}
            aria-label={`Switch to ${mode === 'dark' ? 'light' : 'dark'} mode`}
            className="flex h-9 w-9 items-center justify-center rounded-full border transition-colors cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-secondary)',
            }}
          >
            {mode === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {/* Open Web App CTA */}
          <button
            type="button"
            onClick={onOpenWebApp}
            className="hidden items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-bold transition-all hover:brightness-95 sm:inline-flex sm:text-sm cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-strong)',
              color: 'var(--text-primary)',
            }}
          >
            <LayoutGrid className="h-4 w-4" />
            <span>Open Web App</span>
          </button>

          {/* Primary Download CTA */}
          <a
            href={APK_DOWNLOAD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold shadow-sm transition-all hover:brightness-110 active:scale-[0.98] md:inline-flex sm:text-sm"
            style={{
              backgroundColor: 'var(--accent)',
              color: 'var(--accent-on)',
              boxShadow: '0 10px 24px -8px var(--accent-glow)',
            }}
          >
            <Download className="h-4 w-4" />
            <span>Download APK</span>
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="flex h-9 w-9 items-center justify-center rounded-xl border xl:hidden cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <div
          className="border-t px-4 pb-4 pt-3 xl:hidden"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <div className="mb-3 flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium"
                style={{ color: 'var(--text-primary)' }}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="mb-3">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
              Theme Palette (32 in-app)
            </p>
            <div className="flex flex-wrap gap-1.5">
              {THEME_PALETTES.map((item) => {
                const active = palette === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onPaletteChange(item.id)}
                    className="flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium cursor-pointer"
                    style={{
                      backgroundColor: active ? 'var(--accent-soft)' : 'var(--bg-page)',
                      borderColor: active ? 'var(--accent-border)' : 'var(--border-subtle)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <span
                      className="h-2.5 w-2.5 rounded-full border"
                      style={{
                        borderColor: 'var(--border-strong)',
                        background: `linear-gradient(135deg, ${item.swatch} 50%, ${item.secondarySwatch} 50%)`,
                      }}
                    />
                    {item.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenWebApp();
              }}
              className="flex w-full items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-bold cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-page)',
                borderColor: 'var(--border-strong)',
                color: 'var(--text-primary)',
              }}
            >
              <LayoutGrid className="h-4 w-4" />
              Open LedgerBill Web App (Free DBMS)
            </button>
            <a
              href={APK_DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-on)',
              }}
            >
              <Download className="h-4 w-4" />
              Download LedgerBill v1.0 APK
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
