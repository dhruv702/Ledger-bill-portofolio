import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Bot,
  Camera,
  FileText,
  KeyRound,
  Languages,
  MessageCircle,
  Mic,
  PackagePlus,
  Receipt,
  Scale,
  Shield,
  Sparkles,
  Sunset,
  TrendingUp,
} from 'lucide-react';
import {
  AI_TOOL_CATEGORIES,
  AI_TOOLS,
  type AiToolCategory,
  type AiToolItem,
} from '../data/aiTools';

const ICON_MAP: Record<AiToolItem['iconName'], React.ComponentType<{ className?: string }>> = {
  Camera,
  Mic,
  FileText,
  PackagePlus,
  Receipt,
  Sunset,
  TrendingUp,
  Sparkles,
  Scale,
  Languages,
  MessageCircle,
  Bot,
};

const BYOK_PROVIDERS = [
  'Google Gemini (Free Tier)',
  'Groq Ultra-Fast',
  'OpenRouter',
  'OpenAI',
  'Custom Local / Endpoint',
];

export const AiAssistantSuite: React.FC = () => {
  const [category, setCategory] = useState<AiToolCategory>('All');
  const [selectedToolId, setSelectedToolId] = useState<number>(1);

  const filteredTools =
    category === 'All'
      ? AI_TOOLS
      : AI_TOOLS.filter((t) => t.category === category);

  const activeTool =
    AI_TOOLS.find((t) => t.id === selectedToolId) ?? AI_TOOLS[0];

  return (
    <section className="py-16 sm:py-20" id="ai-suite">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + BYOK Architecture Banner */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span
              className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs font-semibold"
              style={{
                backgroundColor: 'var(--accent-soft)',
                borderColor: 'var(--accent-border)',
                color: 'var(--accent)',
              }}
            >
              <Sparkles className="h-3.5 w-3.5" />
              12 AI SMART SHOP ASSISTANT TOOLS
            </span>
            <h2 className="font-heading mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Practical Shop AI — Zero Monthly AI Subscription
            </h2>
            <p className="mt-2 text-sm sm:text-base" style={{ color: 'var(--text-secondary)' }}>
              Built with a <strong style={{ color: 'var(--text-primary)' }}>Privacy-First BYOK (Bring Your Own Key)</strong>{' '}
              architecture. Connect your own free-tier Gemini, Groq, OpenRouter, or OpenAI key—your
              key and business ledger stay strictly on your Android phone.
            </p>
          </div>

          <div
            className="rounded-2xl border p-4 lg:col-span-5"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <div className="flex items-center gap-2 text-xs font-bold" style={{ color: 'var(--accent)' }}>
              <KeyRound className="h-4 w-4" />
              <span>ON-DEVICE ENCRYPTED KEYSTORE • ZERO MIDDLEWARE</span>
            </div>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {BYOK_PROVIDERS.map((provider) => (
                <span
                  key={provider}
                  className="rounded-lg border px-2.5 py-1 text-[11px] font-medium"
                  style={{
                    backgroundColor: 'var(--bg-page)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  {provider}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {AI_TOOL_CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className="rounded-full border px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer sm:text-sm"
                  style={{
                    backgroundColor: active ? 'var(--accent)' : 'var(--bg-surface)',
                    borderColor: active ? 'var(--accent)' : 'var(--border-subtle)',
                    color: active ? 'var(--accent-on)' : 'var(--text-secondary)',
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
          <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
            Showing {filteredTools.length} of 12 AI Tools • Click any card to inspect workflow
          </span>
        </div>

        {/* Live Inspector Strip for Selected Tool */}
        <div
          className="mt-6 rounded-2xl border p-4 sm:p-5"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--accent-border)',
            boxShadow: 'var(--shadow-card)',
          }}
        >
          <div className="grid gap-4 md:grid-cols-3 md:items-center">
            <div>
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
                Tool #{activeTool.id} Preview • {activeTool.shortTag}
              </span>
              <h3 className="font-heading mt-0.5 text-base font-bold sm:text-lg">
                {activeTool.title}
              </h3>
              <p className="mt-1 text-xs" style={{ color: 'var(--text-secondary)' }}>
                {activeTool.indianUseCase}
              </p>
            </div>

            <div
              className="rounded-xl border p-3 font-mono text-xs"
              style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-subtle)' }}
            >
              <span className="mb-1 block text-[10px] uppercase" style={{ color: 'var(--text-muted)' }}>
                Counter Input
              </span>
              <span style={{ color: 'var(--text-primary)' }}>{activeTool.inputSample}</span>
            </div>

            <div
              className="rounded-xl border p-3 font-mono text-xs"
              style={{
                backgroundColor: 'var(--accent-soft)',
                borderColor: 'var(--accent-border)',
              }}
            >
              <span className="mb-1 block text-[10px] uppercase" style={{ color: 'var(--accent)' }}>
                LedgerBill Output
              </span>
              <span style={{ color: 'var(--text-primary)' }}>{activeTool.outputSample}</span>
            </div>
          </div>
        </div>

        {/* 12-Card Grid */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredTools.map((tool, index) => {
            const Icon = ICON_MAP[tool.iconName];
            const isSelected = tool.id === activeTool.id;
            return (
              <motion.button
                key={tool.id}
                type="button"
                onClick={() => setSelectedToolId(tool.id)}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.3, delay: (index % 4) * 0.05 }}
                className="group flex flex-col justify-between rounded-2xl border p-4 text-left transition-all hover:-translate-y-0.5 cursor-pointer"
                style={{
                  backgroundColor: isSelected ? 'var(--bg-surface-2)' : 'var(--bg-surface)',
                  borderColor: isSelected ? 'var(--accent-border)' : 'var(--border-subtle)',
                }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className="flex h-9 w-9 items-center justify-center rounded-xl"
                      style={{
                        backgroundColor: 'var(--accent-soft)',
                        color: 'var(--accent)',
                      }}
                    >
                      <Icon className="h-4.5 w-4.5" />
                    </div>
                    <span
                      className="rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold"
                      style={{
                        backgroundColor: 'var(--bg-page)',
                        color: 'var(--text-muted)',
                      }}
                    >
                      #{String(tool.id).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="font-heading mt-3 text-base font-bold leading-snug">
                    {tool.title}
                  </h3>
                  <span
                    className="mt-1 inline-block font-mono text-[11px] font-medium"
                    style={{ color: 'var(--accent)' }}
                  >
                    {tool.shortTag}
                  </span>
                  <p
                    className="mt-2 text-xs leading-relaxed"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {tool.summary}
                  </p>
                </div>

                <div
                  className="mt-3.5 flex items-start gap-1.5 border-t pt-2.5 text-[11px]"
                  style={{
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-muted)',
                  }}
                >
                  <Shield className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
                  <span>{tool.offlineFallback}</span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
