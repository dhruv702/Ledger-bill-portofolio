import React from 'react';
import {
  Code2,
  Download,
  ExternalLink,
  LayoutGrid,
  Mail,
  ReceiptText,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { APK_DOWNLOAD_URL, GITHUB_REPO_URL } from '../data/constants';

export const FooterCta: React.FC<{ onOpenWebApp: () => void }> = ({
  onOpenWebApp,
}) => {
  return (
    <footer className="pb-12 pt-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Final Conversion Banner */}
        <div
          className="relative overflow-hidden rounded-3xl border p-7 sm:p-12"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--accent-border)',
            boxShadow: 'var(--shadow-card)',
          }}
        >
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full blur-[90px]"
            style={{ backgroundColor: 'var(--accent-glow)' }}
          />

          <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div
                className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs font-semibold"
                style={{
                  backgroundColor: 'var(--accent-soft)',
                  borderColor: 'var(--accent-border)',
                  color: 'var(--accent)',
                }}
              >
                <Sparkles className="h-3.5 w-3.5" />
                READY FOR EVERY INDIAN MERCHANT
              </div>

              <h2 className="font-heading mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Upgrade Your Counter with LedgerBill v1.0 Today
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed sm:text-base" style={{ color: 'var(--text-secondary)' }}>
                Whether you run a Kirana store, pharmacy, salon, or wholesale counter—or you&apos;re
                a recruiter evaluating production-grade offline-first Kotlin + Jetpack Compose
                architecture—grab the v1.0 APK or explore the repository.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:flex-col xl:flex-row xl:justify-end">
              <button
                type="button"
                onClick={onOpenWebApp}
                className="inline-flex items-center justify-center gap-2.5 rounded-2xl px-6 py-3.5 text-sm font-bold shadow-lg transition-all hover:-translate-y-0.5 hover:brightness-110 cursor-pointer"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-on)',
                  boxShadow: '0 14px 30px -10px var(--accent-glow)',
                }}
              >
                <LayoutGrid className="h-5 w-5" />
                Launch Web App
              </button>

              <a
                href={APK_DOWNLOAD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border px-5 py-3.5 text-sm font-semibold transition-all hover:brightness-110"
                style={{
                  backgroundColor: 'var(--bg-page)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-primary)',
                }}
              >
                <Download className="h-4 w-4" />
                Download APK
              </a>

              <a
                href={GITHUB_REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border px-5 py-3.5 text-sm font-semibold transition-all hover:brightness-110"
                style={{
                  backgroundColor: 'var(--bg-page)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-primary)',
                }}
              >
                <Code2 className="h-4 w-4" />
                GitHub
                <ExternalLink className="h-3.5 w-3.5 opacity-70" />
              </a>
            </div>
          </div>

          {/* Secondary Distribution & Contact Links */}
          <div
            className="relative mt-8 flex flex-wrap items-center justify-between gap-4 border-t pt-6 text-xs"
            style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
          >
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={APK_DOWNLOAD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border px-3 py-2 font-medium transition-colors hover:brightness-110"
                style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-subtle)' }}
              >
                <Smartphone className="h-4 w-4" style={{ color: 'var(--accent)' }} />
                <span>Direct Signed Release APK</span>
              </a>

              <span
                className="inline-flex items-center gap-2 rounded-xl border px-3 py-2 font-medium opacity-85"
                style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-subtle)' }}
                title="Google Play Store listing placeholder"
              >
                <span>▶</span>
                <span>Google Play Store • Coming Soon</span>
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={GITHUB_REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:underline"
              >
                <Code2 className="h-3.5 w-3.5" />
                Developer Portfolio
              </a>
              <a
                href="mailto:support@ledgerbill.app"
                className="inline-flex items-center gap-1.5 hover:underline"
              >
                <Mail className="h-3.5 w-3.5" />
                Contact / Support
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div
          className="mt-8 flex flex-col items-center justify-between gap-3 px-2 text-xs sm:flex-row"
          style={{ color: 'var(--text-muted)' }}
        >
          <div className="flex items-center gap-2">
            <ReceiptText className="h-4 w-4" style={{ color: 'var(--accent)' }} />
            <span>
              <strong style={{ color: 'var(--text-primary)' }}>LedgerBill v1.0</strong> — Offline-First
              Android Billing, POS &amp; AI Shop Assistant
            </span>
          </div>
          <p className="font-mono text-[11px]">
            Built with Kotlin, Jetpack Compose &amp; Room • Made for Bharat 🇮🇳
          </p>
        </div>
      </div>
    </footer>
  );
};
