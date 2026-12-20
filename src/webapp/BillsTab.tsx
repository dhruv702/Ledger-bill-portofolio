import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  MessageCircle,
  Printer,
  Trash2,
  UserPlus,
  Users,
} from 'lucide-react';
import type { DbCustomer, DbInvoice } from '../db/types';
import { uid } from '../db/ledgerDb';
import { formatINR } from '../utils/format';

interface BillsTabProps {
  invoices: DbInvoice[];
  customers: DbCustomer[];
  shopName: string;
  upiId: string;
  onMarkPaid: (invoice: DbInvoice) => Promise<void>;
  onDeleteInvoice: (id: string) => Promise<void>;
  onAddCustomer: (customer: DbCustomer) => Promise<void>;
  onPrintInvoice: (invoice: DbInvoice) => void;
}

export const BillsTab: React.FC<BillsTabProps> = ({
  invoices,
  customers,
  shopName,
  upiId,
  onMarkPaid,
  onDeleteInvoice,
  onAddCustomer,
  onPrintInvoice,
}) => {
  const [subTab, setSubTab] = useState<'invoices' | 'khata'>('invoices');
  const [filter, setFilter] = useState<'all' | 'paid' | 'pending' | 'overdue'>('all');
  const [custName, setCustName] = useState('');
  const [custPhone, setCustPhone] = useState('');

  const filteredInvoices = useMemo(() => {
    const sorted = [...invoices].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
    if (filter === 'all') return sorted;
    return sorted.filter((i) => i.status === filter);
  }, [invoices, filter]);

  const khataSummary = useMemo(() => {
    return customers.map((cust) => {
      const custInvoices = invoices.filter(
        (i) => i.customerId === cust.id || i.customerName === cust.name
      );
      const totalBilled = custInvoices.reduce((s, i) => s + i.grandTotal, 0);
      const totalPaid = custInvoices.reduce((s, i) => s + i.paidAmount, 0);
      const pending = Math.max(0, totalBilled - totalPaid);
      return { cust, count: custInvoices.length, totalBilled, totalPaid, pending };
    });
  }, [customers, invoices]);

  const handleAddCustomer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!custName.trim()) return;
    await onAddCustomer({
      id: uid('cust'),
      name: custName.trim(),
      phone: custPhone.trim(),
      createdAt: new Date().toISOString(),
    });
    setCustName('');
    setCustPhone('');
  };

  return (
    <div className="space-y-4">
      {/* Sub-tab Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          className="inline-flex rounded-2xl border p-1"
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
        >
          <button
            type="button"
            onClick={() => setSubTab('invoices')}
            className="rounded-xl px-4 py-1.5 text-xs font-bold cursor-pointer"
            style={{
              backgroundColor: subTab === 'invoices' ? '#141416' : 'transparent',
              color: subTab === 'invoices' ? '#ffffff' : 'var(--text-secondary)',
            }}
          >
            All Bills ({invoices.length})
          </button>
          <button
            type="button"
            onClick={() => setSubTab('khata')}
            className="rounded-xl px-4 py-1.5 text-xs font-bold cursor-pointer"
            style={{
              backgroundColor: subTab === 'khata' ? '#141416' : 'transparent',
              color: subTab === 'khata' ? '#ffffff' : 'var(--text-secondary)',
            }}
          >
            Customer Khata ({customers.length})
          </button>
        </div>

        {subTab === 'invoices' && (
          <div className="flex flex-wrap gap-1.5">
            {(['all', 'paid', 'pending', 'overdue'] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className="rounded-full border px-3 py-1 text-xs font-semibold capitalize cursor-pointer"
                style={{
                  backgroundColor: filter === f ? '#141416' : 'var(--bg-surface)',
                  borderColor: filter === f ? '#141416' : 'var(--border-subtle)',
                  color: filter === f ? '#ffffff' : 'var(--text-secondary)',
                }}
              >
                {f}
              </button>
            ))}
          </div>
        )}
      </div>

      {subTab === 'invoices' ? (
        <div className="space-y-2.5">
          {filteredInvoices.length === 0 ? (
            <div
              className="rounded-3xl border border-dashed p-10 text-center text-sm"
              style={{ borderColor: 'var(--border-strong)', color: 'var(--text-muted)' }}
            >
              No bills saved yet. Create your first bill in the <strong>Quick Bill / POS</strong>{' '}
              tab — it will be stored permanently in your IndexedDB database.
            </div>
          ) : (
            filteredInvoices.map((inv) => (
              <div
                key={inv.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-4"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold">{inv.invoiceNo}</span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                        inv.status === 'paid'
                          ? 'bg-emerald-100 text-emerald-800'
                          : inv.status === 'pending'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {inv.status}
                    </span>
                    <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                      {inv.paymentMethod}
                    </span>
                  </div>
                  <div className="mt-1 text-sm font-bold">{inv.customerName}</div>
                  <div className="font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    {new Date(inv.createdAt).toLocaleString()} • {inv.lines.length} items
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <div className="mr-2 text-right">
                    <div className="font-mono text-base font-extrabold">
                      {formatINR(inv.grandTotal, true)}
                    </div>
                    <div className="font-mono text-[10px]" style={{ color: 'var(--text-muted)' }}>
                      GST: {formatINR(inv.gstTotal, true)}
                    </div>
                  </div>

                  {inv.status !== 'paid' && (
                    <button
                      type="button"
                      onClick={() => onMarkPaid(inv)}
                      className="inline-flex items-center gap-1 rounded-xl bg-[#141416] px-3 py-1.5 text-xs font-bold text-white cursor-pointer"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Mark Paid
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => onPrintInvoice(inv)}
                    title="Print / View Invoice"
                    className="flex h-8 w-8 items-center justify-center rounded-xl border cursor-pointer"
                    style={{ borderColor: 'var(--border-subtle)' }}
                  >
                    <Printer className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onDeleteInvoice(inv.id)}
                    title="Delete Invoice"
                    className="flex h-8 w-8 items-center justify-center rounded-xl border text-red-600 cursor-pointer"
                    style={{ borderColor: 'var(--border-subtle)' }}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      ) : (
        /* Customer Khata (Udhar) Ledger */
        <div className="space-y-4">
          <form
            onSubmit={handleAddCustomer}
            className="flex flex-wrap items-center gap-2 rounded-2xl border p-4"
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
          >
            <Users className="h-4 w-4" />
            <input
              type="text"
              value={custName}
              onChange={(e) => setCustName(e.target.value)}
              placeholder="New customer name..."
              className="min-w-[160px] flex-1 rounded-xl border px-3 py-2 text-xs outline-none"
              style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-subtle)' }}
            />
            <input
              type="text"
              value={custPhone}
              onChange={(e) => setCustPhone(e.target.value)}
              placeholder="WhatsApp / Mobile (10 digits)"
              className="w-48 rounded-xl border px-3 py-2 font-mono text-xs outline-none"
              style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-subtle)' }}
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#141416] px-4 py-2 text-xs font-bold text-white cursor-pointer"
            >
              <UserPlus className="h-3.5 w-3.5" />
              Add Customer
            </button>
          </form>

          <div className="grid gap-3 sm:grid-cols-2">
            {khataSummary.map(({ cust, count, totalBilled, pending }) => {
              const waText = encodeURIComponent(
                `Namaste ${cust.name} ji 🙏 Gentle reminder from ${shopName}: ₹${pending.toFixed(
                  0
                )} balance is pending on LedgerBill. Pay via UPI: ${upiId}`
              );
              const cleanPhone = cust.phone.replace(/\D/g, '');
              const waUrl = cleanPhone
                ? `https://wa.me/91${cleanPhone.slice(-10)}?text=${waText}`
                : `https://wa.me/?text=${waText}`;

              return (
                <div
                  key={cust.id}
                  className="flex flex-col justify-between rounded-2xl border p-4"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="font-heading text-base font-bold">{cust.name}</div>
                      <div className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
                        {cust.phone || 'No phone'} • {count} bills
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-[10px] font-semibold uppercase" style={{ color: 'var(--text-muted)' }}>
                        Pending Udhar
                      </div>
                      <div
                        className={`font-mono text-base font-extrabold ${
                          pending > 0 ? 'text-blue-700' : 'text-emerald-700'
                        }`}
                      >
                        {formatINR(pending, true)}
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center justify-between border-t pt-3 text-xs" style={{ borderColor: 'var(--border-subtle)' }}>
                    <span className="font-mono" style={{ color: 'var(--text-muted)' }}>
                      Total Billed: {formatINR(totalBilled)}
                    </span>
                    {pending > 0 && (
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#141416] px-3 py-1.5 text-xs font-bold text-white"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        WhatsApp Reminder
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
