import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Layers, Printer, Tag } from 'lucide-react';
import { SHOP_PRESETS } from '../data/presets';
import { formatINR } from '../utils/format';

export const ShopPresetsExplorer: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(SHOP_PRESETS[0].id);
  const railRef = useRef<HTMLDivElement>(null);

  const activePreset =
    SHOP_PRESETS.find((p) => p.id === selectedId) ?? SHOP_PRESETS[0];

  const scrollRail = (dir: -1 | 1) => {
    if (railRef.current) {
      railRef.current.scrollBy({ left: dir * 280, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-16 sm:py-20" id="presets">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span
              className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs font-semibold"
              style={{
                backgroundColor: 'var(--accent-soft)',
                borderColor: 'var(--accent-border)',
                color: 'var(--accent)',
              }}
            >
              <Layers className="h-3.5 w-3.5" />
              18 PRE-CONFIGURED INDIAN SHOP PRESETS
            </span>
            <h2 className="font-heading mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Start Billing in 30 Seconds — Tailored to Your Dukaan
            </h2>
            <p className="mt-2 max-w-2xl text-sm sm:text-base" style={{ color: 'var(--text-secondary)' }}>
              Pick your business type during onboarding to preload starter items, Indian units,
              HSN/SAC codes, and GST slabs automatically.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-end">
            <button
              type="button"
              onClick={() => scrollRail(-1)}
              aria-label="Scroll shop presets left"
              className="flex h-9 w-9 items-center justify-center rounded-full border transition-colors cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollRail(1)}
              aria-label="Scroll shop presets right"
              className="flex h-9 w-9 items-center justify-center rounded-full border transition-colors cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Interactive Horizontal Pill Selector (All 18 Presets) */}
        <div
          ref={railRef}
          className="no-scrollbar mt-7 flex gap-2 overflow-x-auto pb-2"
          role="tablist"
          aria-label="18 Shop Presets"
        >
          {SHOP_PRESETS.map((preset) => {
            const active = preset.id === activePreset.id;
            return (
              <button
                key={preset.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedId(preset.id)}
                className="flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-all cursor-pointer sm:text-sm"
                style={{
                  backgroundColor: active ? 'var(--accent)' : 'var(--bg-surface)',
                  borderColor: active ? 'var(--accent)' : 'var(--border-subtle)',
                  color: active ? 'var(--accent-on)' : 'var(--text-secondary)',
                  boxShadow: active ? '0 10px 24px -10px var(--accent-glow)' : 'none',
                }}
              >
                <span aria-hidden="true">{preset.emoji}</span>
                <span>{preset.name}</span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Preview Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activePreset.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="mt-5 overflow-hidden rounded-3xl border p-5 sm:p-7"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            <div className="grid gap-6 lg:grid-cols-12">
              {/* Left Preset Meta */}
              <div className="flex flex-col justify-between lg:col-span-5">
                <div>
                  <div className="flex items-center gap-3">
                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-2xl text-2xl"
                      style={{ backgroundColor: 'var(--accent-soft)' }}
                    >
                      {activePreset.emoji}
                    </div>
                    <div>
                      <span
                        className="font-mono text-[11px] font-semibold uppercase tracking-wider"
                        style={{ color: 'var(--accent)' }}
                      >
                        Preset #{SHOP_PRESETS.findIndex((p) => p.id === activePreset.id) + 1} of 18
                      </span>
                      <h3 className="font-heading text-xl font-bold sm:text-2xl">
                        {activePreset.shopSampleName}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {activePreset.tagline}
                  </p>
                </div>

                <div className="mt-6 space-y-3">
                  <div
                    className="rounded-2xl border p-3.5"
                    style={{
                      backgroundColor: 'var(--bg-surface-2)',
                      borderColor: 'var(--border-subtle)',
                    }}
                  >
                    <div className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>
                      <Tag className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                      Default Units &amp; GST Slabs
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {activePreset.defaultUnits.map((u) => (
                        <span
                          key={u}
                          className="rounded-md border px-2 py-0.5 font-mono text-xs font-medium"
                          style={{
                            backgroundColor: 'var(--bg-surface)',
                            borderColor: 'var(--border-subtle)',
                          }}
                        >
                          {u}
                        </span>
                      ))}
                      {activePreset.gstSlabs.map((slab) => (
                        <span
                          key={slab}
                          className="rounded-md px-2 py-0.5 font-mono text-xs font-semibold"
                          style={{
                            backgroundColor: 'var(--accent-soft)',
                            color: 'var(--accent)',
                          }}
                        >
                          GST {slab}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs" style={{ color: 'var(--text-secondary)' }}>
                    <span className="inline-flex items-center gap-1.5 font-medium">
                      <Printer className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                      Recommended: <strong style={{ color: 'var(--text-primary)' }}>{activePreset.printerDefault}</strong>
                    </span>
                    <span className="font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>
                      {activePreset.gstMode}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Starter Items Table */}
              <div className="lg:col-span-7">
                <div
                  className="overflow-hidden rounded-2xl border"
                  style={{
                    backgroundColor: 'var(--bg-page)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  <div
                    className="flex items-center justify-between border-b px-4 py-2.5 text-xs font-semibold uppercase tracking-wider"
                    style={{
                      backgroundColor: 'var(--bg-surface-2)',
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--text-muted)',
                    }}
                  >
                    <span>Preloaded Starter Catalog ({activePreset.name})</span>
                    <span className="font-mono">HSN / GST / Rate</span>
                  </div>

                  <div className="divide-y" style={{ borderColor: 'var(--border-subtle)' }}>
                    {activePreset.items.map((item) => (
                      <div
                        key={item.name}
                        className="flex flex-wrap items-center justify-between gap-3 px-4 py-3"
                        style={{ borderColor: 'var(--border-subtle)' }}
                      >
                        <div>
                          <div className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                            {item.name}
                          </div>
                          <div className="mt-0.5 flex items-center gap-2 font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>
                            <span>Unit: {item.unit}</span>
                            <span>•</span>
                            <span>HSN/SAC: {item.hsn}</span>
                            <span>•</span>
                            <span>Stock: {item.stock}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2.5">
                          <span
                            className="rounded-full px-2 py-0.5 font-mono text-[11px] font-semibold"
                            style={{
                              backgroundColor: 'var(--accent-soft)',
                              color: 'var(--accent)',
                            }}
                          >
                            {item.gstRate}% GST
                          </span>
                          <span className="font-mono text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                            {formatINR(item.price)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
