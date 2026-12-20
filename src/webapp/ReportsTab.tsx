import React, { useState } from 'react';
import { Download, Plus, Trash2, TrendingUp } from 'lucide-react';
import { uid } from '../db/ledgerDb';
import type { DbExpense, DbInvoice } from '../db/types';
import { formatINR } from '../utils/format';

interface ReportsTabProps {
  invoices: DbInvoice[];
  expenses: DbExpense[];
  onAddExpense: (expense: DbExpense) => Promise<void>;
  onDeleteExpense: (id: string) => Promise<void>;
}

const CATEGORIES: DbExpense['category'][] = [
  'Rent',
  'Electricity',
  'Staff',
  'Stock',
  'Transport',
  'Other',
];

export const ReportsTab: React.FC<ReportsTabProps> = ({
  invoices,
  expenses,
  onAddExpense,
  onDeleteExpense,
}) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<DbExpense['category']>('Stock');
  const [amount, setAmount] = useState('');

  const totalSales = invoices.reduce((s, i) => s + i.grandTotal, 0);
  const totalGst = invoices.reduce((s, i) => s + i.gstTotal, 0);
  const totalExpenses = expenses.reduce((s, e) => s + e.amount, 0);
  const netCashflow = totalSales - totalExpenses;

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseFloat(amount);
    if (!title.trim() || Number.isNaN(val) || val <= 0) return;
    await onAddExpense({
      id: uid('exp'),
      title: title.trim(),
      category,
      amount: val,
      createdAt: new Date().toISOString(),
    });
    setTitle('');
    setAmount('');
  };

  const exportCsv = () => {
    const header = 'InvoiceNo,Date,Customer,Status,PaymentMethod,Subtotal,GST,GrandTotal\n';
    const rows = invoices
      .map(
        (i) =>
          `"${i.invoiceNo}","${i.createdAt}","${i.customerName}","${i.status}","${i.paymentMethod}",${i.subtotal},${i.gstTotal},${i.grandTotal}`
      )
      .join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ledgerbill-report-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-5">
      {/* KPI Strip */}
      <div className="grid gap-3 sm:grid-cols-4">
        <div className="rounded-2xl bg-[#161619] p-4 text-white">
          <span className="text-xs text-zinc-400">Gross Sales</span>
          <div className="mt-1 font-mono text-xl font-extrabold">{formatINR(totalSales, true)}</div>
        </div>
        <div
          className="rounded-2xl border p-4"
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
        >
          <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
            Total GST Collected
          </span>
          <div className="mt-1 font-mono text-xl font-extrabold">{formatINR(totalGst, true)}</div>
        </div>
        <div
          className="rounded-2xl border p-4"
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
        >
          <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
            Shop Expenses
          </span>
          <div className="mt-1 font-mono text-xl font-extrabold text-red-600">
            {formatINR(totalExpenses, true)}
          </div>
        </div>
        <div
          className="rounded-2xl border p-4"
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
        >
          <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
            Net Cashflow
          </span>
          <div className="mt-1 font-mono text-xl font-extrabold text-emerald-700">
            {formatINR(netCashflow, true)}
          </div>
        </div>
      </div>

      {/* Export Bar */}
      <div
        className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-4"
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
      >
        <div className="flex items-center gap-2 text-xs font-bold">
          <TrendingUp className="h-4 w-4" />
          <span>Export Sales &amp; GST Ledger for CA / Excel</span>
        </div>
        <button
          type="button"
          onClick={exportCsv}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#141416] px-4 py-2 text-xs font-bold text-white cursor-pointer"
        >
          <Download className="h-3.5 w-3.5" />
          Download CSV / Excel
        </button>
      </div>

      {/* Expense Logger */}
      <div
        className="rounded-3xl border p-4 sm:p-5"
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
      >
        <h3 className="font-heading text-base font-bold">Daily Shop Expense Tracker</h3>
        <form onSubmit={handleAdd} className="mt-3 flex flex-wrap gap-2">
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Expense description (e.g. Electricity bill)"
            className="min-w-[180px] flex-1 rounded-xl border px-3 py-2 text-xs outline-none"
            style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-subtle)' }}
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as DbExpense['category'])}
            className="rounded-xl border px-3 py-2 text-xs font-semibold outline-none"
            style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-subtle)' }}
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <input
            type="number"
            required
            min="1"
            step="any"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Amount ₹"
            className="w-28 rounded-xl border px-3 py-2 font-mono text-xs outline-none"
            style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-subtle)' }}
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1 rounded-xl bg-[#141416] px-4 py-2 text-xs font-bold text-white cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            Log Expense
          </button>
        </form>

        <div className="mt-4 space-y-2">
          {expenses.length === 0 ? (
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
              No expenses recorded yet.
            </p>
          ) : (
            expenses.map((exp) => (
              <div
                key={exp.id}
                className="flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs"
                style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-subtle)' }}
              >
                <div>
                  <span className="font-bold">{exp.title}</span>
                  <span
                    className="ml-2 rounded-full px-2 py-0.5 font-mono text-[10px]"
                    style={{ backgroundColor: 'var(--bg-surface-2)' }}
                  >
                    {exp.category}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono font-bold text-red-600">
                    -{formatINR(exp.amount, true)}
                  </span>
                  <button
                    type="button"
                    onClick={() => onDeleteExpense(exp.id)}
                    className="text-zinc-400 hover:text-red-600 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
