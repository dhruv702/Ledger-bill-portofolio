import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  PauseCircle,
  Play,
  Plus,
  Printer,
  QrCode,
  Search,
  Trash2,
  UserPlus,
} from 'lucide-react';
import type {
  DbCustomer,
  DbHeldCart,
  DbInvoice,
  DbInvoiceLine,
  DbProduct,
  DbShopSettings,
} from '../db/types';
import { uid } from '../db/ledgerDb';
import { formatINR } from '../utils/format';
import { UpiQrSvg } from '../components/UpiQrSvg';

interface PosTabProps {
  products: DbProduct[];
  customers: DbCustomer[];
  heldCarts: DbHeldCart[];
  settings: DbShopSettings;
  lines: DbInvoiceLine[];
  setLines: React.Dispatch<React.SetStateAction<DbInvoiceLine[]>>;
  onSaveInvoice: (invoice: DbInvoice) => Promise<void>;
  onHoldCart: (cart: DbHeldCart) => Promise<void>;
  onResumeCart: (cart: DbHeldCart) => Promise<void>;
  onAddCustomer: (customer: DbCustomer) => Promise<void>;
  onPrintInvoice: (invoice: DbInvoice) => void;
}

export const PosTab: React.FC<PosTabProps> = ({
  products,
  customers,
  heldCarts,
  settings,
  lines,
  setLines,
  onSaveInvoice,
  onHoldCart,
  onResumeCart,
  onAddCustomer,
  onPrintInvoice,
}) => {
  const [query, setQuery] = useState('');
  const [gstEnabled, setGstEnabled] = useState(true);
  const [taxMode, setTaxMode] = useState<'CGST_SGST' | 'IGST'>('CGST_SGST');
  const [discount, setDiscount] = useState<number>(0);
  const [selectedCustomerId, setSelectedCustomerId] = useState<string>(
    customers[0]?.id ?? 'cust_walkin'
  );
  const [paymentMethod, setPaymentMethod] = useState<'Cash' | 'UPI' | 'Khata' | 'Card'>('UPI');
  const [showQr, setShowQr] = useState(true);

  // Quick custom item state
  const [customName, setCustomName] = useState('');
  const [customPrice, setCustomPrice] = useState('');
  const [customGst, setCustomGst] = useState('5');

  // Quick new customer inline
  const [showNewCustomer, setShowNewCustomer] = useState(false);
  const [newCustName, setNewCustName] = useState('');
  const [newCustPhone, setNewCustPhone] = useState('');

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.hsn.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }, [products, query]);

  const addProductToCart = (prod: DbProduct) => {
    setLines((prev) => {
      const idx = prev.findIndex((l) => l.productId === prod.id);
      if (idx >= 0) {
        const copy = [...prev];
        const nextQty = copy[idx].qty + 1;
        copy[idx] = {
          ...copy[idx],
          qty: nextQty,
          amount: Number((nextQty * copy[idx].rate).toFixed(2)),
        };
        return copy;
      }
      return [
        ...prev,
        {
          productId: prod.id,
          name: prod.name,
          hsn: prod.hsn,
          unit: prod.unit,
          qty: 1,
          rate: prod.price,
          gstRate: prod.gstRate,
          amount: prod.price,
        },
      ];
    });
  };

  const adjustLineQty = (index: number, delta: number) => {
    setLines((prev) => {
      const copy = [...prev];
      const nextQty = Number((copy[index].qty + delta).toFixed(2));
      if (nextQty <= 0) {
        copy.splice(index, 1);
      } else {
        copy[index] = {
          ...copy[index],
          qty: nextQty,
          amount: Number((nextQty * copy[index].rate).toFixed(2)),
        };
      }
      return copy;
    });
  };

  const handleAddCustomItem = (e: React.FormEvent) => {
    e.preventDefault();
    const rate = parseFloat(customPrice);
    if (!customName.trim() || Number.isNaN(rate) || rate <= 0) return;
    setLines((prev) => [
      ...prev,
      {
        name: customName.trim(),
        hsn: '9999',
        unit: 'pcs',
        qty: 1,
        rate,
        gstRate: parseFloat(customGst) || 0,
        amount: rate,
      },
    ]);
    setCustomName('');
    setCustomPrice('');
  };

  const totals = useMemo(() => {
    const subtotal = lines.reduce((s, l) => s + l.amount, 0);
    const gstTotal = gstEnabled
      ? lines.reduce((s, l) => s + (l.amount * l.gstRate) / 100, 0)
      : 0;
    const disc = Math.max(0, Math.min(discount || 0, subtotal));
    const grandTotal = Math.max(0, Math.round(subtotal + gstTotal - disc));
    return { subtotal, gstTotal, disc, grandTotal };
  }, [lines, gstEnabled, discount]);

  const activeCustomer =
    customers.find((c) => c.id === selectedCustomerId) ?? {
      id: 'cust_walkin',
      name: 'Walk-in Customer',
      phone: '',
    };

  const buildInvoice = (status: 'paid' | 'pending'): DbInvoice => ({
    id: uid('inv'),
    invoiceNo: `LB-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`,
    customerId: activeCustomer.id,
    customerName: activeCustomer.name,
    customerPhone: activeCustomer.phone,
    gstEnabled,
    taxMode,
    discount: totals.disc,
    subtotal: Number(totals.subtotal.toFixed(2)),
    gstTotal: Number(totals.gstTotal.toFixed(2)),
    grandTotal: totals.grandTotal,
    paidAmount: status === 'paid' ? totals.grandTotal : 0,
    status,
    paymentMethod: status === 'pending' ? 'Khata' : paymentMethod,
    lines,
    createdAt: new Date().toISOString(),
  });

  const handleCheckout = async (status: 'paid' | 'pending', printAfter = false) => {
    if (lines.length === 0) return;
    const inv = buildInvoice(status);
    await onSaveInvoice(inv);
    setLines([]);
    setDiscount(0);
    if (printAfter) {
      onPrintInvoice(inv);
    }
  };

  const handleCreateHold = async () => {
    if (lines.length === 0) return;
    await onHoldCart({
      id: uid('hold'),
      label: `${activeCustomer.name} (${lines.length} items)`,
      customerName: activeCustomer.name,
      gstEnabled,
      lines,
      createdAt: new Date().toISOString(),
    });
    setLines([]);
  };

  const handleQuickCreateCustomer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCustName.trim()) return;
    const cust: DbCustomer = {
      id: uid('cust'),
      name: newCustName.trim(),
      phone: newCustPhone.trim(),
      createdAt: new Date().toISOString(),
    };
    await onAddCustomer(cust);
    setSelectedCustomerId(cust.id);
    setNewCustName('');
    setNewCustPhone('');
    setShowNewCustomer(false);
  };

  const upiString = `upi://pay?pa=${encodeURIComponent(settings.upiId)}&pn=${encodeURIComponent(
    settings.shopName
  )}&am=${totals.grandTotal}&cu=INR`;

  return (
    <div className="grid gap-5 lg:grid-cols-12">
      {/* Left: Catalog Picker + Custom Item + Held Carts */}
      <div className="space-y-4 lg:col-span-7">
        {/* Held Carts Bar */}
        {heldCarts.length > 0 && (
          <div
            className="rounded-2xl border p-3"
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
          >
            <div className="mb-2 flex items-center gap-1.5 text-xs font-bold">
              <PauseCircle className="h-4 w-4" />
              <span>Held Walk-In Carts ({heldCarts.length})</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {heldCarts.map((hc) => (
                <button
                  key={hc.id}
                  type="button"
                  onClick={() => onResumeCart(hc)}
                  className="inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold hover:brightness-95 cursor-pointer"
                  style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-subtle)' }}
                >
                  <Play className="h-3 w-3" />
                  {hc.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Search + Tap-to-Add Catalog */}
        <div
          className="rounded-3xl border p-4"
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
        >
          <div className="flex flex-wrap items-center gap-2">
            <div
              className="flex flex-1 items-center gap-2 rounded-xl border px-3 py-2"
              style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-subtle)' }}
            >
              <Search className="h-4 w-4" style={{ color: 'var(--text-muted)' }} />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search items, HSN code, or category..."
                className="w-full bg-transparent text-xs outline-none sm:text-sm"
                style={{ color: 'var(--text-primary)' }}
              />
            </div>
          </div>

          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {filteredProducts.map((prod) => (
              <button
                key={prod.id}
                type="button"
                onClick={() => addProductToCart(prod)}
                className="flex items-center justify-between rounded-2xl border p-3 text-left transition-all hover:border-zinc-500 active:scale-[0.99] cursor-pointer"
                style={{
                  backgroundColor: 'var(--bg-page)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <div className="min-w-0 pr-2">
                  <div className="truncate text-sm font-bold">{prod.name}</div>
                  <div className="mt-0.5 font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    {prod.unit} • HSN {prod.hsn} • GST {prod.gstRate}% • Stock: {prod.stock}
                  </div>
                </div>
                <div className="shrink-0 text-right">
                  <div className="font-mono text-sm font-extrabold">{formatINR(prod.price)}</div>
                  <span className="text-[10px] font-semibold" style={{ color: 'var(--text-muted)' }}>
                    + Add
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* Quick Ad-hoc Item */}
          <form
            onSubmit={handleAddCustomItem}
            className="mt-4 flex flex-wrap items-center gap-2 border-t pt-3"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <input
              type="text"
              value={customName}
              onChange={(e) => setCustomName(e.target.value)}
              placeholder="Quick item name..."
              className="min-w-[140px] flex-1 rounded-xl border px-3 py-2 text-xs outline-none"
              style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-subtle)' }}
            />
            <input
              type="number"
              min="1"
              step="any"
              value={customPrice}
              onChange={(e) => setCustomPrice(e.target.value)}
              placeholder="₹ Rate"
              className="w-24 rounded-xl border px-3 py-2 font-mono text-xs outline-none"
              style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-subtle)' }}
            />
            <select
              value={customGst}
              onChange={(e) => setCustomGst(e.target.value)}
              className="rounded-xl border px-2.5 py-2 font-mono text-xs outline-none"
              style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-subtle)' }}
            >
              <option value="0">0% GST</option>
              <option value="5">5% GST</option>
              <option value="12">12% GST</option>
              <option value="18">18% GST</option>
            </select>
            <button
              type="submit"
              className="inline-flex items-center gap-1 rounded-xl bg-[#141416] px-3.5 py-2 text-xs font-bold text-white cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              Add
            </button>
          </form>
        </div>
      </div>

      {/* Right: Active Bill Cart + Customer + UPI QR + Checkout */}
      <div className="space-y-4 lg:col-span-5">
        <div
          className="rounded-3xl border p-4 sm:p-5"
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
        >
          {/* Customer & Tax Toggles */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3" style={{ borderColor: 'var(--border-subtle)' }}>
            <div className="flex items-center gap-1.5">
              <select
                value={selectedCustomerId}
                onChange={(e) => setSelectedCustomerId(e.target.value)}
                className="rounded-xl border px-2.5 py-1.5 text-xs font-semibold outline-none"
                style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-subtle)' }}
              >
                {customers.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} {c.phone ? `(${c.phone})` : ''}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => setShowNewCustomer((v) => !v)}
                title="Quick add customer"
                className="flex h-8 w-8 items-center justify-center rounded-xl border cursor-pointer"
                style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-subtle)' }}
              >
                <UserPlus className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setGstEnabled((v) => !v)}
                className="rounded-full px-2.5 py-1 font-mono text-[11px] font-bold cursor-pointer"
                style={{
                  backgroundColor: gstEnabled ? '#141416' : 'var(--bg-surface-2)',
                  color: gstEnabled ? '#ffffff' : 'var(--text-primary)',
                }}
              >
                {gstEnabled ? 'GST ON' : 'NON-GST'}
              </button>
              {gstEnabled && (
                <button
                  type="button"
                  onClick={() => setTaxMode((m) => (m === 'CGST_SGST' ? 'IGST' : 'CGST_SGST'))}
                  className="rounded-full border px-2 py-1 font-mono text-[10px] font-semibold cursor-pointer"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  {taxMode === 'CGST_SGST' ? 'CGST+SGST' : 'IGST'}
                </button>
              )}
            </div>
          </div>

          {showNewCustomer && (
            <form onSubmit={handleQuickCreateCustomer} className="mt-3 flex flex-wrap gap-2">
              <input
                type="text"
                value={newCustName}
                onChange={(e) => setNewCustName(e.target.value)}
                placeholder="Customer Name"
                className="flex-1 rounded-xl border px-2.5 py-1.5 text-xs outline-none"
                style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-subtle)' }}
              />
              <input
                type="text"
                value={newCustPhone}
                onChange={(e) => setNewCustPhone(e.target.value)}
                placeholder="Phone"
                className="w-28 rounded-xl border px-2.5 py-1.5 font-mono text-xs outline-none"
                style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-subtle)' }}
              />
              <button
                type="submit"
                className="rounded-xl bg-[#141416] px-3 py-1.5 text-xs font-bold text-white cursor-pointer"
              >
                Save
              </button>
            </form>
          )}

          {/* Cart Items */}
          <div className="mt-3 max-h-[260px] space-y-2 overflow-y-auto pr-1">
            {lines.length === 0 ? (
              <div
                className="rounded-2xl border border-dashed p-6 text-center text-xs"
                style={{ borderColor: 'var(--border-strong)', color: 'var(--text-muted)' }}
              >
                Tap any item on the left (or add a custom item) to build a bill.
              </div>
            ) : (
              lines.map((line, idx) => (
                <div
                  key={`${line.name}-${idx}`}
                  className="flex items-center justify-between gap-2 rounded-2xl border p-2.5"
                  style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-subtle)' }}
                >
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-xs font-bold">{line.name}</div>
                    <div className="font-mono text-[10px]" style={{ color: 'var(--text-muted)' }}>
                      ₹{line.rate}/{line.unit} • GST {gstEnabled ? `${line.gstRate}%` : '0%'}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => adjustLineQty(idx, -1)}
                      className="flex h-6 w-6 items-center justify-center rounded-lg border text-xs font-bold cursor-pointer"
                      style={{ borderColor: 'var(--border-subtle)' }}
                    >
                      -
                    </button>
                    <span className="min-w-[26px] text-center font-mono text-xs font-bold">
                      {line.qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => adjustLineQty(idx, 1)}
                      className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#141416] text-xs font-bold text-white cursor-pointer"
                    >
                      +
                    </button>
                    <span className="ml-1 min-w-[54px] text-right font-mono text-xs font-bold">
                      {formatINR(line.amount)}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Discount + Payment Mode */}
          <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
            <label className="flex items-center justify-between rounded-xl border px-3 py-2" style={{ borderColor: 'var(--border-subtle)' }}>
              <span style={{ color: 'var(--text-muted)' }}>Disc ₹</span>
              <input
                type="number"
                min="0"
                value={discount || ''}
                onChange={(e) => setDiscount(parseFloat(e.target.value) || 0)}
                placeholder="0"
                className="w-16 bg-transparent text-right font-mono font-bold outline-none"
              />
            </label>

            <select
              value={paymentMethod}
              onChange={(e) =>
                setPaymentMethod(e.target.value as 'Cash' | 'UPI' | 'Khata' | 'Card')
              }
              className="rounded-xl border px-3 py-2 font-semibold outline-none"
              style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-subtle)' }}
            >
              <option value="UPI">Pay: UPI</option>
              <option value="Cash">Pay: Cash</option>
              <option value="Card">Pay: Card</option>
              <option value="Khata">Pay: Khata</option>
            </select>
          </div>

          {/* Dark Summary Box + Dynamic UPI QR */}
          <div className="mt-3 rounded-3xl bg-[#161619] p-4 text-white">
            <div className="flex items-center gap-3">
              <div className="flex-1 space-y-1 text-xs">
                <div className="flex justify-between text-zinc-400">
                  <span>Subtotal</span>
                  <span className="font-mono text-zinc-100">{formatINR(totals.subtotal, true)}</span>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>{taxMode === 'CGST_SGST' ? 'CGST + SGST' : 'IGST'}</span>
                  <span className="font-mono text-zinc-100">{formatINR(totals.gstTotal, true)}</span>
                </div>
                {totals.disc > 0 && (
                  <div className="flex justify-between text-zinc-400">
                    <span>Discount</span>
                    <span className="font-mono text-zinc-100">-{formatINR(totals.disc)}</span>
                  </div>
                )}
                <div className="flex items-baseline justify-between border-t border-white/15 pt-2">
                  <span className="font-heading text-sm font-bold">Grand Total</span>
                  <span className="font-mono text-2xl font-extrabold">
                    {formatINR(totals.grandTotal)}
                  </span>
                </div>
              </div>

              {showQr && totals.grandTotal > 0 && (
                <div className="flex shrink-0 flex-col items-center rounded-xl bg-white p-1.5">
                  <UpiQrSvg value={upiString} size={64} fgColor="#09090b" />
                  <span className="mt-0.5 font-mono text-[8px] font-bold text-zinc-900">
                    UPI • {formatINR(totals.grandTotal)}
                  </span>
                </div>
              )}
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2">
              <button
                type="button"
                disabled={lines.length === 0}
                onClick={() => handleCheckout('paid', false)}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-white py-2.5 text-xs font-bold text-zinc-950 disabled:opacity-40 cursor-pointer"
              >
                <CheckCircle2 className="h-4 w-4" />
                Save Paid
              </button>
              <button
                type="button"
                disabled={lines.length === 0}
                onClick={() => handleCheckout('paid', true)}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-white/15 py-2.5 text-xs font-bold text-white hover:bg-white/25 disabled:opacity-40 cursor-pointer"
              >
                <Printer className="h-4 w-4" />
                Save &amp; Print
              </button>
              <button
                type="button"
                disabled={lines.length === 0}
                onClick={() => handleCheckout('pending', false)}
                className="rounded-xl bg-white/12 py-2 text-xs font-semibold text-zinc-200 hover:bg-white/20 disabled:opacity-40 cursor-pointer"
              >
                Save Udhar (Khata)
              </button>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  disabled={lines.length === 0}
                  onClick={handleCreateHold}
                  className="flex flex-1 items-center justify-center gap-1 rounded-xl bg-white/12 py-2 text-xs font-semibold text-zinc-200 hover:bg-white/20 disabled:opacity-40 cursor-pointer"
                >
                  <PauseCircle className="h-3.5 w-3.5" />
                  Hold
                </button>
                <button
                  type="button"
                  onClick={() => setShowQr((v) => !v)}
                  title="Toggle UPI QR"
                  className="flex items-center justify-center rounded-xl bg-white/12 px-2.5 py-2 text-zinc-200 hover:bg-white/20 cursor-pointer"
                >
                  <QrCode className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setLines([])}
                  title="Clear Cart"
                  className="flex items-center justify-center rounded-xl bg-white/12 px-2.5 py-2 text-zinc-200 hover:bg-white/20 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
