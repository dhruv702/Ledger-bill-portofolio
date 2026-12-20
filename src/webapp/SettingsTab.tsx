import React, { useRef, useState } from 'react';
import {
  CheckCircle2,
  CloudUpload,
  Copy,
  Database,
  Download,
  RefreshCw,
  Upload,
} from 'lucide-react';
import {
  exportDatabaseSnapshot,
  importDatabaseSnapshot,
  type FullDbSnapshot,
} from '../db/ledgerDb';
import {
  pullAllFromSupabase,
  pushAllToSupabase,
  SUPABASE_SQL_SCHEMA,
  testSupabaseConnection,
} from '../db/supabaseSync';
import type {
  DbCustomer,
  DbExpense,
  DbHeldCart,
  DbInvoice,
  DbProduct,
  DbShopSettings,
} from '../db/types';

interface SettingsTabProps {
  settings: DbShopSettings;
  counts: {
    products: number;
    invoices: number;
    customers: number;
    expenses: number;
    heldCarts: number;
  };
  data: {
    products: DbProduct[];
    customers: DbCustomer[];
    invoices: DbInvoice[];
    expenses: DbExpense[];
    heldCarts: DbHeldCart[];
  };
  onSaveSettings: (next: DbShopSettings) => Promise<void>;
  onReloadDb: () => Promise<void>;
  onApplyRemoteData: (remote: {
    products: DbProduct[];
    customers: DbCustomer[];
    invoices: DbInvoice[];
    expenses: DbExpense[];
  }) => Promise<void>;
}

export const SettingsTab: React.FC<SettingsTabProps> = ({
  settings,
  counts,
  data,
  onSaveSettings,
  onReloadDb,
  onApplyRemoteData,
}) => {
  const [form, setForm] = useState<DbShopSettings>(settings);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [showSql, setShowSql] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSaveSettings(form);
    setStatusMsg('Shop profile & BYOK/Supabase settings saved to IndexedDB!');
  };

  const handleExportJson = async () => {
    const snap = await exportDatabaseSnapshot();
    const blob = new Blob([JSON.stringify(snap, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ledgerbill-db-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg('Full IndexedDB snapshot exported as JSON.');
  };

  const handleImportJson = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as FullDbSnapshot;
      await importDatabaseSnapshot(parsed);
      await onReloadDb();
      setStatusMsg('Database restored cleanly from JSON backup!');
    } catch {
      setStatusMsg('Invalid JSON backup file.');
    }
  };

  const handleTestSupabase = async () => {
    await onSaveSettings(form);
    const res = await testSupabaseConnection(form.supabaseUrl, form.supabaseAnonKey);
    setStatusMsg(res.message);
  };

  const handlePushSupabase = async () => {
    try {
      await onSaveSettings(form);
      await pushAllToSupabase(form.supabaseUrl, form.supabaseAnonKey, {
        products: data.products,
        customers: data.customers,
        invoices: data.invoices,
        expenses: data.expenses,
      });
      const updated = { ...form, lastSyncedAt: new Date().toISOString() };
      setForm(updated);
      await onSaveSettings(updated);
      setStatusMsg('Pushed all local IndexedDB records to Supabase PostgreSQL!');
    } catch (err) {
      setStatusMsg(err instanceof Error ? err.message : 'Supabase push failed.');
    }
  };

  const handlePullSupabase = async () => {
    try {
      const remote = await pullAllFromSupabase(form.supabaseUrl, form.supabaseAnonKey);
      await onApplyRemoteData(remote);
      setStatusMsg(
        `Pulled ${remote.products.length} products, ${remote.invoices.length} bills, ${remote.customers.length} customers from Supabase!`
      );
    } catch (err) {
      setStatusMsg(err instanceof Error ? err.message : 'Supabase pull failed.');
    }
  };

  const copySql = async () => {
    await navigator.clipboard.writeText(SUPABASE_SQL_SCHEMA);
    setStatusMsg('Copied Supabase PostgreSQL schema to clipboard!');
  };

  return (
    <div className="space-y-5">
      {statusMsg && (
        <div className="flex items-center gap-2 rounded-2xl bg-[#141416] px-4 py-3 text-xs font-semibold text-white">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
          <span>{statusMsg}</span>
        </div>
      )}

      {/* Shop Profile & UPI Settings */}
      <form
        onSubmit={handleSave}
        className="rounded-3xl border p-5"
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
      >
        <h3 className="font-heading text-base font-bold">Shop Profile &amp; UPI QR Settings</h3>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <label className="text-xs font-semibold">
            Shop Name
            <input
              type="text"
              value={form.shopName}
              onChange={(e) => setForm({ ...form, shopName: e.target.value })}
              className="mt-1 w-full rounded-xl border px-3 py-2 text-xs outline-none"
              style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-subtle)' }}
            />
          </label>
          <label className="text-xs font-semibold">
            Business Subtitle
            <input
              type="text"
              value={form.subtitle}
              onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
              className="mt-1 w-full rounded-xl border px-3 py-2 text-xs outline-none"
              style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-subtle)' }}
            />
          </label>
          <label className="text-xs font-semibold">
            GSTIN
            <input
              type="text"
              value={form.gstin}
              onChange={(e) => setForm({ ...form, gstin: e.target.value })}
              className="mt-1 w-full rounded-xl border px-3 py-2 font-mono text-xs outline-none"
              style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-subtle)' }}
            />
          </label>
          <label className="text-xs font-semibold">
            Merchant UPI ID (for Bill QR)
            <input
              type="text"
              value={form.upiId}
              onChange={(e) => setForm({ ...form, upiId: e.target.value })}
              className="mt-1 w-full rounded-xl border px-3 py-2 font-mono text-xs outline-none"
              style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-subtle)' }}
            />
          </label>
        </div>

        <button
          type="submit"
          className="mt-4 rounded-xl bg-[#141416] px-5 py-2.5 text-xs font-bold text-white cursor-pointer"
        >
          Save Settings to IndexedDB
        </button>
      </form>

      {/* Free Built-In Offline DBMS (IndexedDB) */}
      <div
        className="rounded-3xl border p-5"
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Database className="h-5 w-5" />
            <h3 className="font-heading text-base font-bold">
              Built-In Free Offline DBMS (IndexedDB: ledgerbill_db)
            </h3>
          </div>
          <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-800">
            ACTIVE • 100% FREE
          </span>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
          {[
            { label: 'products', val: counts.products },
            { label: 'invoices', val: counts.invoices },
            { label: 'customers', val: counts.customers },
            { label: 'expenses', val: counts.expenses },
            { label: 'held_carts', val: counts.heldCarts },
          ].map((t) => (
            <div
              key={t.label}
              className="rounded-2xl border p-3 text-center"
              style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-subtle)' }}
            >
              <div className="font-mono text-lg font-extrabold">{t.val}</div>
              <div className="font-mono text-[10px]" style={{ color: 'var(--text-muted)' }}>
                {t.label}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#141416] px-4 py-2 text-xs font-bold text-white cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            Export JSON Backup
          </button>
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-bold cursor-pointer"
            style={{ borderColor: 'var(--border-strong)' }}
          >
            <Upload className="h-3.5 w-3.5" />
            Restore JSON Backup
          </button>
          <input
            ref={fileRef}
            type="file"
            accept=".json,application/json"
            onChange={handleImportJson}
            className="hidden"
          />
        </div>
      </div>

      {/* Optional Free Supabase Cloud PostgreSQL Sync */}
      <div
        className="rounded-3xl border p-5"
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <CloudUpload className="h-5 w-5" />
            <h3 className="font-heading text-base font-bold">
              Optional Free Cloud DBMS: Supabase PostgreSQL Sync
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setShowSql((v) => !v)}
            className="rounded-full border px-3 py-1 font-mono text-[11px] font-semibold cursor-pointer"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            {showSql ? 'Hide SQL Schema' : 'View Free Setup SQL'}
          </button>
        </div>

        <p className="mt-1.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
          Want multi-device cloud backup? Create a free project on{' '}
          <a
            href="https://supabase.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            supabase.com
          </a>
          , run the SQL schema below once, and paste your Project URL &amp; Anon Key.
        </p>

        {showSql && (
          <div className="mt-3 rounded-2xl bg-[#141416] p-3 text-zinc-100">
            <div className="mb-2 flex items-center justify-between">
              <span className="font-mono text-[10px] text-zinc-400">
                Supabase SQL Editor Script
              </span>
              <button
                type="button"
                onClick={copySql}
                className="inline-flex items-center gap-1 rounded-lg bg-white/15 px-2.5 py-1 text-[10px] font-bold cursor-pointer"
              >
                <Copy className="h-3 w-3" />
                Copy SQL
              </button>
            </div>
            <pre className="max-h-48 overflow-auto font-mono text-[10px] leading-relaxed text-zinc-300">
              {SUPABASE_SQL_SCHEMA}
            </pre>
          </div>
        )}

        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <input
            type="url"
            value={form.supabaseUrl}
            onChange={(e) => setForm({ ...form, supabaseUrl: e.target.value })}
            placeholder="https://xxxxx.supabase.co"
            className="rounded-xl border px-3 py-2 font-mono text-xs outline-none"
            style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-subtle)' }}
          />
          <input
            type="password"
            value={form.supabaseAnonKey}
            onChange={(e) => setForm({ ...form, supabaseAnonKey: e.target.value })}
            placeholder="Supabase Anon Public Key"
            className="rounded-xl border px-3 py-2 font-mono text-xs outline-none"
            style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-subtle)' }}
          />
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleTestSupabase}
            className="rounded-xl border px-3.5 py-2 text-xs font-bold cursor-pointer"
            style={{ borderColor: 'var(--border-strong)' }}
          >
            Test Connection
          </button>
          <button
            type="button"
            onClick={handlePushSupabase}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#141416] px-4 py-2 text-xs font-bold text-white cursor-pointer"
          >
            <CloudUpload className="h-3.5 w-3.5" />
            Push Local → Supabase
          </button>
          <button
            type="button"
            onClick={handlePullSupabase}
            className="inline-flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-bold cursor-pointer"
            style={{ borderColor: 'var(--border-strong)' }}
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Pull Supabase → Local
          </button>
        </div>
      </div>
    </div>
  );
};
