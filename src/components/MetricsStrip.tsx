import React from 'react';
import { motion } from 'framer-motion';
import { Bot, Database, FileSpreadsheet, Store } from 'lucide-react';

const METRICS = [
  {
    icon: Database,
    value: '100% Offline-First',
    detail: 'Room SQLite local database, works with zero internet',
    tag: 'LOCAL-FIRST',
  },
  {
    icon: FileSpreadsheet,
    value: '30+ Invoice Templates',
    detail: 'A4 PDF Tax Invoices & 80mm Thermal ESC/POS slips',
    tag: 'PRINT & PDF',
  },
  {
    icon: Store,
    value: '18 Shop Presets',
    detail: 'Kirana, Pharmacy, Salon, Restaurant, Jewellery & more',
    tag: 'READY CATALOG',
  },
  {
    icon: Bot,
    value: '12 AI Shop Tools',
    detail: 'BYOK: Gemini Free Tier, Groq, OpenRouter, OpenAI',
    tag: 'PRIVACY BYOK',
  },
];

export const MetricsStrip: React.FC = () => {
  return (
    <section className="relative py-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {METRICS.map((m, idx) => {
            const Icon = m.icon;
            return (
              <motion.div
                key={m.value}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: idx * 0.07 }}
                className="group rounded-2xl border p-5 transition-all hover:-translate-y-0.5"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                  boxShadow: 'var(--shadow-card)',
                }}
              >
                <div className="mb-3 flex items-center justify-between">
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-xl"
                    style={{
                      backgroundColor: 'var(--accent-soft)',
                      color: 'var(--accent)',
                    }}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <span
                    className="rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider"
                    style={{
                      backgroundColor: 'var(--bg-surface-2)',
                      color: 'var(--text-muted)',
                    }}
                  >
                    {m.tag}
                  </span>
                </div>
                <h3 className="font-heading text-lg font-bold tracking-tight">
                  {m.value}
                </h3>
                <p className="mt-1 text-sm leading-snug" style={{ color: 'var(--text-secondary)' }}>
                  {m.detail}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
