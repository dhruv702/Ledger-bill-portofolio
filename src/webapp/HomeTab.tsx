import React, { useState } from 'react';
import {
  AlertTriangle,
  Calculator,
  CheckCircle2,
  ChevronRight,
  Clock,
  KeyRound,
  MessageSquareText,
  Mic,
  Plus,
  ScanLine,
  Sparkles,
  Wallet,
} from 'lucide-react';
import type { DbInvoice, DbInvoiceLine, DbProduct, DbShopSettings } from '../db/types';
import { formatINR } from '../utils/format';
import { parseFastBillOffline } from './aiParser';

export type WebAppTab = 'home' | 'pos' | 'bills' | 'catalog' | 'reports' | 'settings';

interface HomeTabProps {
  settings: DbShopSettings;
  products: DbProduct[];
  invoices: DbInvoice[];
  heldCount: number;
  onNavigate: (tab: WebAppTab) => void;
  onAddParsedLinesToPos: (lines: DbInvoiceLine[]) => void;
  onQuickExpense: () => void;
}

export const HomeTab: React.FC<HomeTabProps> = ({
  settings,
  products,
  invoices,
  heldCount,
  onNavigate,
  onAddParsedLinesToPos,
  onQuickExpense,
}) => {
  const [aiPrompt, setAiPrompt] = useState(
    '2 Aashirvaad Atta, 1 Amul Butter, 3 Tata Salt'
  );
  const [showAiComposer, setShowAiComposer] = useState(false);

  const paidInvoices = invoices.filter((i) => i.status === 'paid');
  const pendingInvoices = invoices.filter((i) => i.status === 'pending');
  const overdueInvoices = invoices.filter((i) => i.status === 'overdue');

  const paidTotal = paidInvoices.reduce((s, i) => s + i.grandTotal, 0);
  const pendingTotal = pendingInvoices.reduce(
    (s, i) => s + Math.max(0, i.grandTotal - i.paidAmount),
    0
  );
  const overdueTotal = overdueInvoices.reduce(
    (s, i) => s + Math.max(0, i.grandTotal - i.paidAmount),
    0
  );
  const totalSales = invoices.reduce((s, i) => s + i.grandTotal, 0);

  const handleRunFastAi = () => {
    const parsed = parseFastBillOffline(aiPrompt, products);
    if (parsed.length > 0) {
      onAddParsedLinesToPos(parsed);
      setShowAiComposer(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Total Sales Dark Hero Card (Matches real Android app) */}
      <div className="relative overflow-hidden rounded-3xl bg-[#161619] p-5 text-white shadow-md sm:p-6">
        <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/[0.04]" />
        <div className="pointer-events-none absolute -bottom-12 right-10 h-32 w-32 rounded-full bg-white/[0.04]" />

        <div className="relative flex items-center justify-between gap-4">
          <div>
            <span className="text-xs font-medium text-zinc-300">Total Sales</span>
            <div className="mt-1 font-mono text-3xl font-extrabold tracking-tight sm:text-4xl">
              {formatINR(totalSales, true)}
            </div>
            <div className="mt-3 inline-flex items-center rounded-full bg-white/12 px-3 py-1 text-xs font-medium text-zinc-200">
              {paidInvoices.length} paid • {pendingInvoices.length + overdueInvoices.length} pending •{' '}
              {heldCount} drafts
            </div>
          </div>

          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/12">
            <Wallet className="h-6 w-6" />
          </div>
        </div>
      </div>

      {/* Scan Item & Quick Bill Two-Column Row */}
      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => onNavigate('pos')}
          className="flex items-center gap-3 rounded-2xl bg-[#141416] p-4 text-left text-white shadow-sm transition-transform hover:brightness-110 active:scale-[0.99] cursor-pointer"
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/12">
            <ScanLine className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <div className="font-heading text-sm font-bold sm:text-base">Scan / Search</div>
            <div className="truncate text-xs text-zinc-400">
              {products.length} catalog SKUs ready
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('pos')}
          className="flex items-center gap-3 rounded-2xl border p-4 text-left transition-transform hover:brightness-95 active:scale-[0.99] cursor-pointer"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--text-primary)',
          }}
        >
          <div
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
            style={{ backgroundColor: 'var(--bg-surface-2)' }}
          >
            <Calculator className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <div className="font-heading text-sm font-bold sm:text-base">Quick Bill</div>
            <div className="truncate text-xs" style={{ color: 'var(--text-muted)' }}>
              Fast counter POS
            </div>
          </div>
        </button>
      </div>

      {/* AI Fast Bill Card */}
      <div
        className="rounded-3xl border p-4 sm:p-5"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-bold">
            <Sparkles className="h-4 w-4" />
            <span>
              AI Fast Bill •{' '}
              {settings.byokApiKey ? `BYOK (${settings.byokProvider.toUpperCase()})` : 'Offline Smart Parser'}
            </span>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('settings')}
            className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-page)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <KeyRound className="h-3.5 w-3.5" />
            {settings.byokApiKey ? 'Key Saved' : 'API Key'}
          </button>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2.5">
          <button
            type="button"
            onClick={() => setShowAiComposer((v) => !v)}
            className="flex flex-col items-center rounded-2xl border p-3 text-center transition-colors hover:brightness-95 cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-page)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#18181b] text-white">
              <Sparkles className="h-4.5 w-4.5" />
            </div>
            <span className="mt-2 text-xs font-bold">Fast Text Bill</span>
            <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
              Parchi / Paste
            </span>
          </button>

          <button
            type="button"
            onClick={() => setShowAiComposer(true)}
            className="flex flex-col items-center rounded-2xl border p-3 text-center transition-colors hover:brightness-95 cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-page)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#18181b] text-white">
              <Mic className="h-4.5 w-4.5" />
            </div>
            <span className="mt-2 text-xs font-bold">Voice / Hinglish</span>
            <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
              Any language
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('reports')}
            className="flex flex-col items-center rounded-2xl border p-3 text-center transition-colors hover:brightness-95 cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-page)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-700 text-white">
              <MessageSquareText className="h-4.5 w-4.5" />
            </div>
            <span className="mt-2 text-xs font-bold">Profit Brief</span>
            <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
              Live SQLite/IDB
            </span>
          </button>
        </div>

        {showAiComposer && (
          <div
            className="mt-3 rounded-2xl border p-3"
            style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-strong)' }}
          >
            <label className="block text-xs font-semibold">
              Type or paste Hinglish / Parchi items (e.g. &quot;2 atta, ek butter, 3 salt&quot;):
            </label>
            <div className="mt-2 flex flex-col gap-2 sm:flex-row">
              <input
                type="text"
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                className="flex-1 rounded-xl border px-3 py-2 font-mono text-xs outline-none"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-primary)',
                }}
              />
              <button
                type="button"
                onClick={handleRunFastAi}
                className="rounded-xl bg-[#141416] px-4 py-2 text-xs font-bold text-white cursor-pointer"
              >
                Convert to Bill →
              </button>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => setShowAiComposer((v) => !v)}
          className="mt-3 flex w-full items-center justify-between rounded-2xl border px-3.5 py-2.5 text-xs font-semibold cursor-pointer"
          style={{
            backgroundColor: 'var(--bg-page)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <span className="flex items-center gap-2">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Try Hinglish / Parchi Fast Bill Parser right here</span>
          </span>
          <ChevronRight className="h-4 w-4" style={{ color: 'var(--text-muted)' }} />
        </button>
      </div>

      {/* 3 Status Cards Row: Paid / Pending / Overdue */}
      <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
        <button
          type="button"
          onClick={() => onNavigate('bills')}
          className="rounded-2xl border p-3 text-left transition-all hover:brightness-95 cursor-pointer sm:p-4"
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
              <span className="h-2 w-2 rounded-full bg-emerald-600" />
              Paid
            </span>
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          </div>
          <div className="mt-2 font-mono text-sm font-bold sm:text-base">
            {formatINR(paidTotal, true)}
          </div>
          <div className="mt-0.5 text-xs text-emerald-700">{paidInvoices.length} inv</div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('bills')}
          className="rounded-2xl border p-3 text-left transition-all hover:brightness-95 cursor-pointer sm:p-4"
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700">
              <span className="h-2 w-2 rounded-full bg-blue-600" />
              Pending
            </span>
            <Clock className="h-4 w-4 text-blue-600" />
          </div>
          <div className="mt-2 font-mono text-sm font-bold sm:text-base">
            {formatINR(pendingTotal, true)}
          </div>
          <div className="mt-0.5 text-xs text-blue-700">{pendingInvoices.length} inv</div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('bills')}
          className="rounded-2xl border p-3 text-left transition-all hover:brightness-95 cursor-pointer sm:p-4"
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-700">
              <span className="h-2 w-2 rounded-full bg-red-600" />
              Overdue
            </span>
            <AlertTriangle className="h-4 w-4 text-red-600" />
          </div>
          <div className="mt-2 font-mono text-sm font-bold sm:text-base">
            {formatINR(overdueTotal, true)}
          </div>
          <div className="mt-0.5 text-xs text-red-700">{overdueInvoices.length} inv</div>
        </button>
      </div>

      {/* Add Expense Bar */}
      <button
        type="button"
        onClick={onQuickExpense}
        className="flex w-full items-center justify-between rounded-2xl border px-4 py-3.5 text-left transition-colors hover:brightness-95 cursor-pointer"
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
      >
        <div className="flex items-center gap-3">
          <div
            className="flex h-9 w-9 items-center justify-center rounded-xl"
            style={{ backgroundColor: 'var(--bg-surface-2)' }}
          >
            <Plus className="h-4 w-4" />
          </div>
          <div>
            <div className="text-sm font-bold">Add Expense</div>
            <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
              Track rent, stock, electricity, staff &amp; transport
            </div>
          </div>
        </div>
        <ChevronRight className="h-4 w-4" style={{ color: 'var(--text-muted)' }} />
      </button>
    </div>
  );
};
