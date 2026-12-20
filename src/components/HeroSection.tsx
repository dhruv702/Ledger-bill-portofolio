import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertTriangle,
  ArrowLeft,
  BarChart3,
  Bluetooth,
  Calculator,
  CheckCircle2,
  ChevronRight,
  Clock,
  CloudCheck,
  Download,
  KeyRound,
  LayoutGrid,
  MessageSquareText,
  Mic,
  Minus,
  Play,
  Plus,
  QrCode,
  ReceiptText,
  ScanLine,
  Settings,
  ShieldCheck,
  Sparkles,
  Store,
  Trash2,
  TrendingUp,
  Users,
  Wallet,
  WifiOff,
} from 'lucide-react';
import { APK_DOWNLOAD_URL } from '../data/constants';
import { HERO_POS_CATALOG, INITIAL_HERO_CART } from '../data/posDemo';
import { formatINR } from '../utils/format';
import { UpiQrSvg } from './UpiQrSvg';

type PhoneTab = 'home' | 'pos' | 'bills' | 'reports' | 'catalog';

export const HeroSection: React.FC<{ onOpenWebApp: () => void }> = ({
  onOpenWebApp,
}) => {
  const [phoneTab, setPhoneTab] = useState<PhoneTab>('home');
  const [cart, setCart] = useState<Record<string, number>>(INITIAL_HERO_CART);
  const [gstEnabled, setGstEnabled] = useState<boolean>(true);
  const [showQrSheet, setShowQrSheet] = useState<boolean>(true);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Live Home Dashboard state matching the real app screenshot (starts clean ₹0.00, updates when user saves a bill!)
  const [paidTotal, setPaidTotal] = useState<number>(0);
  const [paidCount, setPaidCount] = useState<number>(0);
  const [pendingTotal, setPendingTotal] = useState<number>(0);
  const [pendingCount, setPendingCount] = useState<number>(0);

  const triggerToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg((curr) => (curr === msg ? null : curr));
    }, 2600);
  };

  const adjustQty = (id: string, delta: number) => {
    setCart((prev) => {
      const nextQty = (prev[id] ?? 0) + delta;
      const updated = { ...prev };
      if (nextQty <= 0) {
        delete updated[id];
      } else {
        updated[id] = nextQty;
      }
      return updated;
    });
  };

  const totals = useMemo(() => {
    let subtotal = 0;
    let totalGst = 0;
    let itemCount = 0;

    HERO_POS_CATALOG.forEach((item) => {
      const qty = cart[item.id] ?? 0;
      if (qty > 0) {
        const lineBase = item.price * qty;
        subtotal += lineBase;
        if (gstEnabled) {
          totalGst += (lineBase * item.gstRate) / 100;
        }
        itemCount += qty;
      }
    });

    const cgst = totalGst / 2;
    const sgst = totalGst / 2;
    const grandTotal = Math.round(subtotal + totalGst);

    return { subtotal, cgst, sgst, totalGst, grandTotal, itemCount };
  }, [cart, gstEnabled]);

  const handleSaveBill = (status: 'paid' | 'pending') => {
    if (totals.itemCount === 0) {
      triggerToast('Add at least 1 item to save bill');
      return;
    }
    if (status === 'paid') {
      setPaidTotal((v) => v + totals.grandTotal);
      setPaidCount((c) => c + 1);
      triggerToast(`Saved Paid Bill (${formatINR(totals.grandTotal)}) & queued 80mm print`);
    } else {
      setPendingTotal((v) => v + totals.grandTotal);
      setPendingCount((c) => c + 1);
      triggerToast(`Added ${formatINR(totals.grandTotal)} to Customer Khata (Pending)`);
    }
    setPhoneTab('home');
  };

  const totalSales = paidTotal + pendingTotal;
  const upiString = `upi://pay?pa=ganeshkirana@okaxis&pn=LedgerBill&am=${totals.grandTotal}&cu=INR&tn=INV-1042`;

  return (
    <section className="relative overflow-hidden pb-16 pt-10 sm:pb-24 sm:pt-14">
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-40" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Copy Column */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-6"
        >
          {/* Badge */}
          <div
            className="mb-6 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold tracking-wide"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-strong)',
              color: 'var(--text-primary)',
            }}
          >
            <WifiOff className="h-3.5 w-3.5" />
            <span>100% Offline-First • Zero Subscription • Built for Bharat</span>
          </div>

          <h1 className="font-heading text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.4rem]">
            Smart Billing, POS &amp;{' '}
            <span className="underline decoration-2 underline-offset-8">
              AI Shop Assistant
            </span>{' '}
            in Your Pocket.
          </h1>

          <p
            className="mt-5 max-w-xl text-base leading-relaxed sm:text-lg"
            style={{ color: 'var(--text-secondary)' }}
          >
            Create GST/Non-GST invoices in seconds, print on 80mm Bluetooth thermal printers,
            manage Customer Khata (Udhar), and automate inventory using{' '}
            <strong style={{ color: 'var(--text-primary)' }}>12 Bring-Your-Own-Key (BYOK)</strong>{' '}
            AI tools—completely offline.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onOpenWebApp}
              className="inline-flex items-center gap-2.5 rounded-2xl px-6 py-3.5 text-sm font-bold shadow-lg transition-all hover:-translate-y-0.5 hover:brightness-110 active:translate-y-0 cursor-pointer sm:text-base"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-on)',
              }}
            >
              <LayoutGrid className="h-5 w-5" />
              Open LedgerBill Web App
            </button>

            <a
              href={APK_DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-2xl border px-5 py-3.5 text-sm font-semibold transition-all hover:brightness-95 sm:text-base"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-strong)',
                color: 'var(--text-primary)',
              }}
            >
              <Download className="h-4 w-4" />
              Download APK v1.0
            </a>

            <button
              type="button"
              onClick={() => setPhoneTab((t) => (t === 'pos' ? 'home' : 'pos'))}
              className="inline-flex items-center gap-2 rounded-2xl border px-4 py-3.5 text-sm font-semibold transition-all hover:brightness-95 cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-page)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-secondary)',
              }}
            >
              <Play className="h-4 w-4" />
              {phoneTab === 'pos' ? 'Home Preview' : 'Quick Phone Demo'}
            </button>
          </div>

          {/* Trust Micro Pills */}
          <div
            className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs font-medium"
            style={{ color: 'var(--text-secondary)' }}
          >
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4" style={{ color: 'var(--text-primary)' }} />
              Room SQLite Local DB
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Bluetooth className="h-4 w-4" style={{ color: 'var(--text-primary)' }} />
              ESC/POS 80mm Thermal
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="h-4 w-4" style={{ color: 'var(--text-primary)' }} />
              Android 7.0 – 16 Ready
            </span>
          </div>
        </motion.div>

        {/* Right Interactive Android Device Mockup (Faithful to Real LedgerBill App UI) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="flex flex-col items-center lg:col-span-6 lg:items-end"
        >
          <div className="relative w-full max-w-[390px]">
            {/* Android Phone Frame */}
            <div
              className="relative overflow-hidden rounded-[2.6rem] border-[7px] bg-[#f4f4f6] text-[#141416] shadow-2xl"
              style={{
                borderColor: '#18181b',
                boxShadow: '0 28px 64px -20px rgba(0, 0, 0, 0.35)',
              }}
            >
              {/* Android Status Bar */}
              <div className="flex items-center justify-between bg-[#f4f4f6] px-5 pb-1.5 pt-2.5 text-[10px] font-semibold text-zinc-700">
                <div className="flex items-center gap-1.5">
                  <span>6:06</span>
                  <span className="inline-block h-2 w-2 rounded-[2px] bg-zinc-700" />
                </div>
                <div className="h-3.5 w-3.5 rounded-full bg-zinc-900" />
                <div className="flex items-center gap-1 font-mono text-[9px] text-zinc-600">
                  <span>VoLTE</span>
                  <span>4G</span>
                  <span className="rounded border border-zinc-600 px-1 font-bold text-zinc-800">
                    67%
                  </span>
                </div>
              </div>

              {/* Screen Body */}
              <div className="relative min-h-[590px] bg-[#f4f4f6] px-3.5 pb-20 pt-1">
                {phoneTab === 'home' && (
                  <>
                    {/* App Header matching real screenshot */}
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-zinc-200 bg-zinc-200/70 text-zinc-900">
                          <Store className="h-5 w-5" />
                        </div>
                        <div>
                          <div className="font-heading text-base font-extrabold leading-tight text-zinc-950">
                            LedgerBill
                          </div>
                          <div className="text-[11px] font-medium text-zinc-500">
                            General / Cust...
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setPhoneTab('reports')}
                          className="inline-flex items-center gap-1 rounded-full border border-zinc-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-zinc-800 shadow-2xs hover:bg-zinc-50 cursor-pointer"
                        >
                          <TrendingUp className="h-3 w-3" />
                          Profit
                        </button>
                        <button
                          type="button"
                          onClick={() => triggerToast('Drive Auto-Backup synced locally ✓')}
                          className="inline-flex items-center gap-1 rounded-full border border-zinc-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-zinc-800 shadow-2xs hover:bg-zinc-50 cursor-pointer"
                        >
                          <CloudCheck className="h-3 w-3" />
                          Sync...
                        </button>
                      </div>
                    </div>

                    {/* Total Sales Black Hero Card */}
                    <div className="relative overflow-hidden rounded-3xl bg-[#18181b] p-4 text-white shadow-md">
                      <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/[0.05]" />
                      <div className="pointer-events-none absolute -bottom-10 right-6 h-24 w-24 rounded-full bg-white/[0.04]" />

                      <div className="relative flex items-center justify-between gap-3">
                        <div>
                          <span className="text-[11px] font-medium text-zinc-300">
                            Total Sales
                          </span>
                          <div className="mt-0.5 font-mono text-[26px] font-bold tracking-tight text-white">
                            {formatINR(totalSales, true)}
                          </div>
                          <div className="mt-2.5 inline-flex items-center rounded-full bg-white/12 px-2.5 py-1 text-[10px] font-medium text-zinc-200">
                            {paidCount} paid • {pendingCount} pending • 0 drafts
                          </div>
                        </div>

                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/12 text-white">
                          <Wallet className="h-5 w-5" />
                        </div>
                      </div>
                    </div>

                    {/* Scan Item & Quick Bill Two-Column Row */}
                    <div className="mt-3 grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          setPhoneTab('pos');
                          triggerToast('CameraX + ML Kit barcode scanner ready');
                        }}
                        className="flex items-center gap-2.5 rounded-2xl bg-[#141416] p-3 text-left text-white shadow-sm transition-transform active:scale-[0.98] cursor-pointer"
                      >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/12">
                          <ScanLine className="h-4.5 w-4.5" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-bold leading-tight">Scan Item</div>
                          <div className="truncate text-[10px] text-zinc-400">
                            Camera barco...
                          </div>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => setPhoneTab('pos')}
                        className="flex items-center gap-2.5 rounded-2xl border border-zinc-200 bg-white p-3 text-left text-zinc-900 shadow-2xs transition-transform active:scale-[0.98] cursor-pointer"
                      >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-zinc-100 text-zinc-900">
                          <Calculator className="h-4.5 w-4.5" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-bold leading-tight">Quick Bill</div>
                          <div className="truncate text-[10px] text-zinc-500">
                            Fast counter
                          </div>
                        </div>
                      </button>
                    </div>

                    {/* AI Fast Bill • Google Gemini Card */}
                    <div className="mt-3 rounded-3xl border border-zinc-200 bg-white p-3 shadow-2xs">
                      <div className="mb-2.5 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-zinc-900">
                          <Sparkles className="h-3.5 w-3.5" />
                          <span>AI Fast Bill • Google Gemini</span>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            triggerToast('BYOK Key stored locally in Android Keystore')
                          }
                          className="inline-flex items-center gap-1 rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 text-[10px] font-semibold text-zinc-800 hover:bg-zinc-100 cursor-pointer"
                        >
                          <KeyRound className="h-2.5 w-2.5" />
                          API Key
                        </button>
                      </div>

                      <div className="grid grid-cols-3 gap-2">
                        <button
                          type="button"
                          onClick={() => triggerToast('Photo Bill: Multi-scan 1–10 items')}
                          className="flex flex-col items-center rounded-2xl border border-zinc-200 bg-[#f8f8fa] px-2 py-2.5 text-center hover:bg-zinc-100 cursor-pointer"
                        >
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#18181b] text-white">
                            <Sparkles className="h-4 w-4" />
                          </div>
                          <span className="mt-1.5 text-[11px] font-bold text-zinc-900">
                            Photo Bill
                          </span>
                          <span className="text-[9px] text-zinc-500">Multi-scan</span>
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            triggerToast('Voice Bill: Hindi / Gujarati / Hinglish ready')
                          }
                          className="flex flex-col items-center rounded-2xl border border-zinc-200 bg-[#f8f8fa] px-2 py-2.5 text-center hover:bg-zinc-100 cursor-pointer"
                        >
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#18181b] text-white">
                            <Mic className="h-4 w-4" />
                          </div>
                          <span className="mt-1.5 text-[11px] font-bold text-zinc-900">
                            Voice Bill
                          </span>
                          <span className="text-[9px] text-zinc-500">Any language</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => triggerToast('Ask AI: Query your SQLite bills & stock')}
                          className="flex flex-col items-center rounded-2xl border border-zinc-200 bg-[#f8f8fa] px-2 py-2.5 text-center hover:bg-zinc-100 cursor-pointer"
                        >
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-700 text-white">
                            <MessageSquareText className="h-4 w-4" />
                          </div>
                          <span className="mt-1.5 text-[11px] font-bold text-zinc-900">
                            Ask AI
                          </span>
                          <span className="text-[9px] text-zinc-500">Data chat</span>
                        </button>
                      </div>

                      <a
                        href="#ai-suite"
                        className="mt-2.5 flex items-center justify-between rounded-2xl border border-zinc-200 bg-[#f8f8fa] px-3 py-2 text-[11px] font-semibold text-zinc-800 hover:bg-zinc-100"
                      >
                        <span className="flex items-center gap-1.5 truncate">
                          <Sparkles className="h-3.5 w-3.5 shrink-0" />
                          All AI Tools: Parchi, Stock-In, EO...
                        </span>
                        <ChevronRight className="h-3.5 w-3.5 shrink-0 text-zinc-500" />
                      </a>
                    </div>

                    {/* 3 Status Cards Row: Paid / Pending / Overdue */}
                    <div className="mt-3 grid grid-cols-3 gap-2">
                      <div className="rounded-2xl border border-zinc-200 bg-white p-2.5 shadow-2xs">
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                            Paid
                          </span>
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                        </div>
                        <div className="mt-1.5 font-mono text-xs font-bold text-zinc-900">
                          {formatINR(paidTotal, true)}
                        </div>
                        <div className="mt-0.5 text-[10px] text-emerald-700">{paidCount} inv</div>
                      </div>

                      <div className="rounded-2xl border border-zinc-200 bg-white p-2.5 shadow-2xs">
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-blue-700">
                            <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                            Pending
                          </span>
                          <Clock className="h-3.5 w-3.5 text-blue-600" />
                        </div>
                        <div className="mt-1.5 font-mono text-xs font-bold text-zinc-900">
                          {formatINR(pendingTotal, true)}
                        </div>
                        <div className="mt-0.5 text-[10px] text-blue-700">{pendingCount} inv</div>
                      </div>

                      <div className="rounded-2xl border border-zinc-200 bg-white p-2.5 shadow-2xs">
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-red-700">
                            <span className="h-1.5 w-1.5 rounded-full bg-red-600" />
                            Overdue
                          </span>
                          <AlertTriangle className="h-3.5 w-3.5 text-red-600" />
                        </div>
                        <div className="mt-1.5 font-mono text-xs font-bold text-zinc-900">
                          ₹0.00
                        </div>
                        <div className="mt-0.5 text-[10px] text-red-700">0 inv</div>
                      </div>
                    </div>

                    {/* Add Expense Bar */}
                    <button
                      type="button"
                      onClick={() => triggerToast('Expense tracker: Rent, Stock, Electricity, Staff')}
                      className="mt-3 flex w-full items-center gap-2.5 rounded-2xl border border-zinc-200 bg-white px-3 py-2.5 text-left shadow-2xs hover:bg-zinc-50 cursor-pointer"
                    >
                      <Plus className="h-4 w-4 text-zinc-700" />
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-zinc-900">Add Expense</div>
                        <div className="truncate text-[10px] text-zinc-500">
                          Track rent, stock, electricity &amp;...
                        </div>
                      </div>
                    </button>
                  </>
                )}

                {phoneTab === 'pos' && (
                  /* Interactive Quick Bill / New Bill POS View */
                  <div>
                    <div className="mb-2.5 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => setPhoneTab('home')}
                        className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-2.5 py-1 text-xs font-semibold text-zinc-800 cursor-pointer"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" />
                        Home
                      </button>
                      <span className="font-heading text-xs font-bold text-zinc-900">
                        Quick Bill • INV-1042
                      </span>
                      <button
                        type="button"
                        onClick={() => setGstEnabled((v) => !v)}
                        className="rounded-full px-2.5 py-1 font-mono text-[10px] font-bold cursor-pointer"
                        style={{
                          backgroundColor: gstEnabled ? '#141416' : '#e4e4e7',
                          color: gstEnabled ? '#ffffff' : '#18181b',
                        }}
                      >
                        {gstEnabled ? 'GST ON' : 'NON-GST'}
                      </button>
                    </div>

                    <div className="mb-1.5 flex items-center justify-between px-1">
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                        Tap Items to Add
                      </span>
                      <button
                        type="button"
                        onClick={() => setCart({})}
                        className="inline-flex items-center gap-1 text-[10px] text-zinc-500 hover:text-zinc-900 cursor-pointer"
                      >
                        <Trash2 className="h-3 w-3" />
                        Clear
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-1.5">
                      {HERO_POS_CATALOG.map((item) => {
                        const qty = cart[item.id] ?? 0;
                        return (
                          <div
                            key={item.id}
                            className="flex flex-col justify-between rounded-2xl border p-2 transition-all"
                            style={{
                              backgroundColor: '#ffffff',
                              borderColor: qty > 0 ? '#141416' : '#e4e4e7',
                            }}
                          >
                            <button
                              type="button"
                              onClick={() => adjustQty(item.id, 1)}
                              className="text-left cursor-pointer"
                            >
                              <div className="flex items-start justify-between gap-1">
                                <span className="line-clamp-1 text-[11px] font-bold text-zinc-900">
                                  {item.name}
                                </span>
                                {qty > 0 && (
                                  <span className="shrink-0 rounded-full bg-[#141416] px-1.5 py-0.5 font-mono text-[9px] font-bold text-white">
                                    ×{qty}
                                  </span>
                                )}
                              </div>
                              <div className="mt-0.5 flex items-center justify-between font-mono text-[10px] text-zinc-500">
                                <span>
                                  ₹{item.price}/{item.unit}
                                </span>
                                <span>{gstEnabled ? `${item.gstRate}%` : '0%'}</span>
                              </div>
                            </button>

                            {qty > 0 && (
                              <div className="mt-1.5 flex items-center justify-between border-t border-zinc-100 pt-1">
                                <button
                                  type="button"
                                  onClick={() => adjustQty(item.id, -1)}
                                  aria-label={`Remove one ${item.name}`}
                                  className="flex h-5 w-5 items-center justify-center rounded bg-zinc-100 text-zinc-800 hover:bg-zinc-200 cursor-pointer"
                                >
                                  <Minus className="h-3 w-3" />
                                </button>
                                <span className="font-mono text-[10px] font-bold text-zinc-900">
                                  {formatINR(item.price * qty)}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => adjustQty(item.id, 1)}
                                  aria-label={`Add one ${item.name}`}
                                  className="flex h-5 w-5 items-center justify-center rounded bg-[#141416] text-white cursor-pointer"
                                >
                                  <Plus className="h-3 w-3" />
                                </button>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {/* Live Summary & UPI QR */}
                    <div className="mt-2.5 rounded-3xl bg-[#18181b] p-3 text-white">
                      <div className="flex items-center gap-3">
                        <div className="flex-1 space-y-1 text-[11px]">
                          <div className="flex justify-between text-zinc-400">
                            <span>Subtotal ({totals.itemCount})</span>
                            <span className="font-mono text-zinc-100">
                              {formatINR(totals.subtotal, true)}
                            </span>
                          </div>
                          <div className="flex justify-between text-zinc-400">
                            <span>CGST + SGST</span>
                            <span className="font-mono text-zinc-100">
                              {gstEnabled
                                ? `${formatINR(totals.cgst, true)} + ${formatINR(totals.sgst, true)}`
                                : '₹0.00'}
                            </span>
                          </div>
                          <div className="flex items-baseline justify-between border-t border-white/15 pt-1.5">
                            <span className="font-heading text-xs font-bold">Total</span>
                            <span className="font-mono text-lg font-extrabold text-white">
                              {formatINR(totals.grandTotal)}
                            </span>
                          </div>
                        </div>

                        {showQrSheet && (
                          <div className="flex shrink-0 flex-col items-center rounded-xl bg-white p-1.5">
                            <UpiQrSvg value={upiString} size={54} fgColor="#09090b" />
                            <span className="mt-0.5 font-mono text-[8px] font-bold text-zinc-900">
                              UPI • {formatINR(totals.grandTotal)}
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="mt-2.5 grid grid-cols-3 gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleSaveBill('pending')}
                          className="rounded-xl bg-white/12 py-2 text-[10px] font-semibold text-white hover:bg-white/20 cursor-pointer"
                        >
                          Save Khata
                        </button>
                        <button
                          type="button"
                          onClick={() => setShowQrSheet((v) => !v)}
                          className="flex items-center justify-center gap-1 rounded-xl bg-white/12 py-2 text-[10px] font-semibold text-white hover:bg-white/20 cursor-pointer"
                        >
                          <QrCode className="h-3 w-3" />
                          {showQrSheet ? 'Hide QR' : 'Show QR'}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSaveBill('paid')}
                          className="flex items-center justify-center gap-1 rounded-xl bg-white py-2 text-[10px] font-bold text-zinc-950 hover:bg-zinc-100 cursor-pointer"
                        >
                          <Bluetooth className="h-3 w-3" />
                          Print &amp; Paid
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {(phoneTab === 'bills' || phoneTab === 'reports' || phoneTab === 'catalog') && (
                  /* Secondary App Tab Previews */
                  <div>
                    <div className="mb-3 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => setPhoneTab('home')}
                        className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-2.5 py-1 text-xs font-semibold text-zinc-800 cursor-pointer"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" />
                        Home
                      </button>
                      <span className="font-heading text-sm font-bold capitalize text-zinc-950">
                        {phoneTab === 'bills'
                          ? 'Bills & Khata'
                          : phoneTab === 'reports'
                          ? 'Profit & GST Reports'
                          : 'Catalog & Stock'}
                      </span>
                      <span className="font-mono text-[10px] text-zinc-500">Offline DB</span>
                    </div>

                    <div className="space-y-2">
                      {phoneTab === 'bills' && (
                        <>
                          <div className="rounded-2xl border border-zinc-200 bg-white p-3">
                            <div className="flex justify-between text-xs font-bold">
                              <span>Paid Invoices</span>
                              <span className="font-mono text-emerald-700">{formatINR(paidTotal, true)}</span>
                            </div>
                            <p className="mt-1 text-[11px] text-zinc-500">
                              {paidCount} completed bills stored in Room SQLite.
                            </p>
                          </div>
                          <div className="rounded-2xl border border-zinc-200 bg-white p-3">
                            <div className="flex justify-between text-xs font-bold">
                              <span>Pending Udhar (Khata)</span>
                              <span className="font-mono text-blue-700">{formatINR(pendingTotal, true)}</span>
                            </div>
                            <p className="mt-1 text-[11px] text-zinc-500">
                              {pendingCount} pending credit entries ready for 1-tap WhatsApp reminder.
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => setPhoneTab('pos')}
                            className="w-full rounded-2xl bg-[#141416] py-3 text-xs font-bold text-white cursor-pointer"
                          >
                            + Create Quick Bill
                          </button>
                        </>
                      )}

                      {phoneTab === 'reports' && (
                        <div className="rounded-2xl border border-zinc-200 bg-white p-3.5 space-y-2.5 text-xs">
                          <div className="flex justify-between">
                            <span className="text-zinc-500">Gross Sales</span>
                            <span className="font-mono font-bold">{formatINR(totalSales, true)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-zinc-500">Est. Net Margin (18%)</span>
                            <span className="font-mono font-bold text-emerald-700">
                              {formatINR(totalSales * 0.18, true)}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-zinc-500">Exports</span>
                            <span className="font-mono font-semibold">Excel / JSON / PDF</span>
                          </div>
                        </div>
                      )}

                      {phoneTab === 'catalog' &&
                        HERO_POS_CATALOG.map((item) => (
                          <div
                            key={item.id}
                            className="flex items-center justify-between rounded-2xl border border-zinc-200 bg-white px-3 py-2 text-xs"
                          >
                            <div>
                              <div className="font-bold text-zinc-900">{item.name}</div>
                              <div className="font-mono text-[10px] text-zinc-500">
                                HSN {item.hsn} • GST {item.gstRate}%
                              </div>
                            </div>
                            <span className="font-mono font-bold">₹{item.price}</span>
                          </div>
                        ))}
                    </div>
                  </div>
                )}

                {/* Toast inside Phone */}
                <AnimatePresence>
                  {toastMsg && (
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 12 }}
                      className="absolute inset-x-3.5 bottom-20 z-20 flex items-center gap-2 rounded-2xl bg-[#141416] px-3 py-2 text-[11px] font-medium text-white shadow-lg"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                      <span>{toastMsg}</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Floating + New Bill FAB (shown on Home tab like screenshot) */}
                {phoneTab === 'home' && (
                  <button
                    type="button"
                    onClick={() => setPhoneTab('pos')}
                    className="absolute bottom-[74px] right-3.5 z-10 inline-flex items-center gap-2 rounded-2xl bg-[#141416] px-4 py-3 text-xs font-bold text-white shadow-xl transition-transform hover:scale-105 active:scale-95 cursor-pointer"
                  >
                    <Plus className="h-4 w-4" />
                    <span>New Bill</span>
                  </button>
                )}

                {/* Bottom 5-Tab Navigation Bar matching real screenshot */}
                <div className="absolute inset-x-0 bottom-0 grid grid-cols-5 border-t border-zinc-200 bg-white px-2 py-2">
                  {[
                    { id: 'home' as const, label: 'Home', icon: LayoutGrid },
                    { id: 'bills' as const, label: 'Bills', icon: ReceiptText },
                    { id: 'reports' as const, label: 'Reports', icon: BarChart3 },
                    { id: 'catalog' as const, label: 'Catalog', icon: Users },
                    { id: 'settings' as const, label: 'Settings', icon: Settings },
                  ].map((tab) => {
                    const Icon = tab.icon;
                    const active =
                      phoneTab === tab.id || (phoneTab === 'pos' && tab.id === 'bills');
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => {
                          if (tab.id === 'settings') {
                            triggerToast('32 Material You themes & Drive Backup in Settings');
                          } else {
                            setPhoneTab(tab.id);
                          }
                        }}
                        className="flex flex-col items-center gap-0.5 cursor-pointer"
                      >
                        <div
                          className="flex h-7 w-11 items-center justify-center rounded-full transition-colors"
                          style={{
                            backgroundColor: active ? '#e4e4e7' : 'transparent',
                            color: active ? '#141416' : '#71717a',
                          }}
                        >
                          <Icon className="h-4 w-4" />
                        </div>
                        <span
                          className="text-[10px] font-semibold"
                          style={{ color: active ? '#141416' : '#71717a' }}
                        >
                          {tab.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <p className="mt-3 text-center font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>
            Interactive Preview • Tap <strong>Quick Bill</strong> or <strong>+ New Bill</strong> to test live billing
          </p>
        </motion.div>
      </div>
    </section>
  );
};
