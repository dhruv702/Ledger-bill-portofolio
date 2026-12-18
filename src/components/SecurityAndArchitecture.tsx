import React from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  CloudCog,
  Cpu,
  Database,
  FileJson,
  HardDriveDownload,
  Lock,
  Smartphone,
  TabletSmartphone,
} from 'lucide-react';

const TECH_SPECS = [
  {
    label: 'Platform Support',
    value: 'Android 7.0 (API 24) → Android 16 (API 36)',
    icon: Smartphone,
  },
  {
    label: 'UI & Architecture',
    value: 'Kotlin, Jetpack Compose, Material Design 3, Coroutines & StateFlow, Clean MVVM + Repository pattern',
    icon: Cpu,
  },
  {
    label: 'Storage & Hardware',
    value: 'Room (SQLite) offline-first DB, CameraX + ML Kit, ZXing QR, Bluetooth ESC/POS thermal printing',
    icon: Database,
  },
  {
    label: 'Adaptive UI & Themes',
    value: 'Bottom Nav on phones + Navigation Rail on tablets/foldables, 32 Theme Palettes + Dynamic Material You, plain-language error handling',
    icon: TabletSmartphone,
  },
];

export const SecurityAndArchitecture: React.FC = () => {
  return (
    <section className="py-16 sm:py-20" id="privacy">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Data Ownership Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col justify-between rounded-3xl border p-6 sm:p-8 lg:col-span-5"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            <div>
              <span
                className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs font-semibold"
                style={{
                  backgroundColor: 'var(--accent-soft)',
                  borderColor: 'var(--accent-border)',
                  color: 'var(--accent)',
                }}
              >
                <Lock className="h-3.5 w-3.5" />
                100% DATA OWNERSHIP
              </span>
              <h2 className="font-heading mt-4 text-2xl font-extrabold tracking-tight sm:text-3xl">
                Your Ledger Never Touches Our Servers
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                There is no LedgerBill cloud, no forced subscription, and no third-party data
                broker. Every bill, customer Khata, and inventory SKU lives in your phone&apos;s
                Room SQLite database.
              </p>

              <div className="mt-6 space-y-3.5">
                <div
                  className="rounded-2xl border p-4"
                  style={{
                    backgroundColor: 'var(--bg-page)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  <div className="flex items-center gap-2.5">
                    <CloudCog className="h-5 w-5 shrink-0" style={{ color: 'var(--accent)' }} />
                    <h3 className="font-heading text-sm font-bold">
                      Google Drive Auto-Backup &amp; Restore
                    </h3>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    Uses Android <code className="font-mono">CredentialManager</code> + Drive OAuth
                    to sync encrypted snapshots directly to your{' '}
                    <strong style={{ color: 'var(--text-primary)' }}>personal Google Drive</strong>.
                    Switch phones in minutes.
                  </p>
                </div>

                <div
                  className="rounded-2xl border p-4"
                  style={{
                    backgroundColor: 'var(--bg-page)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  <div className="flex items-center gap-2.5">
                    <FileJson className="h-5 w-5 shrink-0" style={{ color: 'var(--accent)' }} />
                    <h3 className="font-heading text-sm font-bold">
                      Local JSON &amp; Excel Ledger Exports
                    </h3>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    Export full offline backups as portable JSON archives or share GST-ready Excel
                    workbooks directly with your Chartered Accountant.
                  </p>
                </div>
              </div>
            </div>

            <div
              className="mt-6 flex items-center gap-2 border-t pt-4 text-xs font-medium"
              style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
            >
              <CheckCircle2 className="h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />
              <span>Zero ads • Zero trackers • Works in airplane mode</span>
            </div>
          </motion.div>

          {/* Developer & Technical Specs Card */}
          <motion.div
            id="tech-stack"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="flex flex-col justify-between rounded-3xl border p-6 sm:p-8 lg:col-span-7"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs font-semibold"
                  style={{
                    backgroundColor: 'var(--accent-soft)',
                    borderColor: 'var(--accent-border)',
                    color: 'var(--accent)',
                  }}
                >
                  <HardDriveDownload className="h-3.5 w-3.5" />
                  ANDROID ARCHITECTURE &amp; SPECS
                </span>
                <span
                  className="rounded-full px-2.5 py-0.5 font-mono text-[11px]"
                  style={{ backgroundColor: 'var(--bg-surface-2)', color: 'var(--text-muted)' }}
                >
                  For Tech Evaluators &amp; Recruiters
                </span>
              </div>

              <h2 className="font-heading mt-4 text-2xl font-extrabold tracking-tight sm:text-3xl">
                Modern Native Kotlin &amp; Jetpack Compose Engineering
              </h2>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                Built with clean separation of concerns, reactive unidirectional data flow, and
                hardware-level POS integrations tested across budget phones, tablets, and
                foldables.
              </p>

              <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
                {TECH_SPECS.map((spec) => {
                  const Icon = spec.icon;
                  return (
                    <div
                      key={spec.label}
                      className="rounded-2xl border p-4"
                      style={{
                        backgroundColor: 'var(--bg-page)',
                        borderColor: 'var(--border-subtle)',
                      }}
                    >
                      <div className="flex items-center gap-2">
                        <div
                          className="flex h-8 w-8 items-center justify-center rounded-lg"
                          style={{
                            backgroundColor: 'var(--accent-soft)',
                            color: 'var(--accent)',
                          }}
                        >
                          <Icon className="h-4 w-4" />
                        </div>
                        <span
                          className="font-mono text-xs font-bold uppercase tracking-wider"
                          style={{ color: 'var(--accent)' }}
                        >
                          {spec.label}
                        </span>
                      </div>
                      <p
                        className="mt-2.5 text-xs leading-relaxed sm:text-[13px]"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {spec.value}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Architecture Layer Strip */}
            <div
              className="mt-6 flex flex-wrap items-center justify-between gap-2 rounded-2xl border px-4 py-3 font-mono text-[11px]"
              style={{
                backgroundColor: 'var(--bg-surface-2)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-secondary)',
              }}
            >
              <span>Compose UI (M3)</span>
              <span>→</span>
              <span>ViewModel (StateFlow)</span>
              <span>→</span>
              <span>Repository</span>
              <span>→</span>
              <span style={{ color: 'var(--accent)' }}>Room SQLite / BT ESC-POS / BYOK AI</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
