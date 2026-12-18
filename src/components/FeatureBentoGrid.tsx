import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Bluetooth,
  Calculator,
  FileSpreadsheet,
  IndianRupee,
  MessageSquare,
  PackageCheck,
  PauseCircle,
  Play,
  QrCode,
  Wallet,
} from 'lucide-react';
import { formatINR } from '../utils/format';

const HOLD_CARTS = [
  { id: 'HOLD-01', label: 'Counter 1 • Sharma Ji', items: 7, total: 845 },
  { id: 'HOLD-02', label: 'Phone Order • Meera', items: 4, total: 1290 },
  { id: 'HOLD-03', label: 'Walk-in • Tea & Snacks', items: 2, total: 185 },
];

const KHATA_MESSAGES: Record<'en' | 'hi' | 'gu', string> = {
  en: 'Namaste Ramesh Patel ji 🙏 Gentle reminder from Shree Ganesh Kirana: ₹2,480 balance is pending on LedgerBill. Pay via UPI: ganeshkirana@okaxis',
  hi: 'नमस्ते रमेश पटेल जी 🙏 श्री गणेश किराना से याद दिलाना था कि आपका ₹2,480 बकाया (Udhar) बाकी है। कृपया UPI द्वारा भुगतान करें।',
  gu: 'નમસ્તે રમેશભાઈ પટેલ 🙏 શ્રી ગણેશ કિરાણા તરફથી યાદ અપાવવાનું કે આપના ₹2,480 બાકી છે. કૃપા કરીને UPI દ્વારા ચૂકવણી કરો.',
};

export const FeatureBentoGrid: React.FC = () => {
  const [taxType, setTaxType] = useState<'CGST_SGST' | 'IGST' | 'NON_GST'>('CGST_SGST');
  const [activeHoldId, setActiveHoldId] = useState<string>('HOLD-01');
  const [khataLang, setKhataLang] = useState<'en' | 'hi' | 'gu'>('hi');

  const baseAmt = 1000;
  const gstAmt = taxType === 'NON_GST' ? 0 : 180;

  return (
    <section className="py-16 sm:py-20" id="features">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span
            className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs font-semibold"
            style={{
              backgroundColor: 'var(--accent-soft)',
              borderColor: 'var(--accent-border)',
              color: 'var(--accent)',
            }}
          >
            <IndianRupee className="h-3.5 w-3.5" />
            CORE BILLING, POS &amp; KHATA ENGINE
          </span>
          <h2 className="font-heading mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Everything a Busy Indian Counter Needs—Zero Lag
          </h2>
          <p className="mt-2 text-sm sm:text-base" style={{ color: 'var(--text-secondary)' }}>
            Engineered around real counter rush hours: switch GST/Non-GST, park walk-in carts,
            collect Udhar via WhatsApp, and print thermal receipts over Bluetooth.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-10 grid gap-5 md:grid-cols-12">
          {/* 1. Fast GST & Non-GST Billing (Large 7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col justify-between rounded-3xl border p-6 md:col-span-7"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-2xl"
                  style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                >
                  <Calculator className="h-5 w-5" />
                </div>
                <div className="flex rounded-full border p-0.5 text-[11px] font-semibold" style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-surface-2)' }}>
                  {(['CGST_SGST', 'IGST', 'NON_GST'] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTaxType(t)}
                      className="rounded-full px-2.5 py-1 transition-colors cursor-pointer"
                      style={{
                        backgroundColor: taxType === t ? 'var(--accent)' : 'transparent',
                        color: taxType === t ? 'var(--accent-on)' : 'var(--text-secondary)',
                      }}
                    >
                      {t === 'CGST_SGST' ? 'CGST+SGST' : t === 'IGST' ? 'IGST' : 'Non-GST'}
                    </button>
                  ))}
                </div>
              </div>

              <h3 className="font-heading mt-4 text-xl font-bold">
                Fast GST &amp; Non-GST Billing
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                Instant CGST+SGST or interstate IGST calculation, HSN/SAC codes, flat or %
                discounts, auto round-off, and multi-unit conversions (`kg`/`gm`, `box`/`pcs`).
              </p>
            </div>

            <div
              className="mt-5 grid grid-cols-3 gap-2 rounded-2xl border p-3.5 font-mono text-xs"
              style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-subtle)' }}
            >
              <div>
                <span className="block text-[10px]" style={{ color: 'var(--text-muted)' }}>
                  Taxable (HSN 8504)
                </span>
                <span className="font-bold">{formatINR(baseAmt)}</span>
              </div>
              <div>
                <span className="block text-[10px]" style={{ color: 'var(--text-muted)' }}>
                  {taxType === 'CGST_SGST'
                    ? 'CGST 9% + SGST 9%'
                    : taxType === 'IGST'
                    ? 'IGST 18%'
                    : 'Non-GST Memo'}
                </span>
                <span className="font-bold" style={{ color: 'var(--accent)' }}>
                  {taxType === 'CGST_SGST'
                    ? '₹90 + ₹90'
                    : taxType === 'IGST'
                    ? '₹180'
                    : '₹0'}
                </span>
              </div>
              <div className="text-right">
                <span className="block text-[10px]" style={{ color: 'var(--text-muted)' }}>
                  Net Payable
                </span>
                <span className="text-sm font-extrabold">{formatINR(baseAmt + gstAmt)}</span>
              </div>
            </div>
          </motion.div>

          {/* 2. Hold / Resume Walk-In Bills (5 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.06 }}
            className="flex flex-col justify-between rounded-3xl border p-6 md:col-span-5"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            <div>
              <div
                className="flex h-11 w-11 items-center justify-center rounded-2xl"
                style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
              >
                <PauseCircle className="h-5 w-5" />
              </div>
              <h3 className="font-heading mt-4 text-xl font-bold">
                Hold / Resume Walk-In Bills
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                Customer forgot to grab milk? Park their cart in 1 tap, serve the next shopper, and
                resume anytime without losing items.
              </p>
            </div>

            <div className="mt-5 space-y-2">
              {HOLD_CARTS.map((cart) => {
                const selected = cart.id === activeHoldId;
                return (
                  <button
                    key={cart.id}
                    type="button"
                    onClick={() => setActiveHoldId(cart.id)}
                    className="flex w-full items-center justify-between rounded-xl border px-3 py-2 text-left text-xs transition-all cursor-pointer"
                    style={{
                      backgroundColor: selected ? 'var(--accent-soft)' : 'var(--bg-page)',
                      borderColor: selected ? 'var(--accent-border)' : 'var(--border-subtle)',
                    }}
                  >
                    <div>
                      <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                        {cart.label}
                      </span>
                      <span className="ml-2 font-mono text-[10px]" style={{ color: 'var(--text-muted)' }}>
                        {cart.items} items
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold">{formatINR(cart.total)}</span>
                      <Play className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* 3. Customer Khata (Udhar) Ledger (5 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="flex flex-col justify-between rounded-3xl border p-6 md:col-span-5"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            <div>
              <div className="flex items-center justify-between">
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-2xl"
                  style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                >
                  <MessageSquare className="h-5 w-5" />
                </div>
                <div className="flex gap-1 rounded-full border p-0.5 text-[10px] font-semibold" style={{ borderColor: 'var(--border-subtle)' }}>
                  {(['hi', 'gu', 'en'] as const).map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => setKhataLang(lang)}
                      className="rounded-full px-2 py-0.5 uppercase cursor-pointer"
                      style={{
                        backgroundColor: khataLang === lang ? 'var(--accent)' : 'transparent',
                        color: khataLang === lang ? 'var(--accent-on)' : 'var(--text-secondary)',
                      }}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              </div>

              <h3 className="font-heading mt-4 text-xl font-bold">
                Customer Khata (Udhar) Ledger
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                Track total billed, partial payments, and pending Udhar balances per customer with
                1-tap WhatsApp payment reminders.
              </p>
            </div>

            <div
              className="mt-5 rounded-2xl border p-3.5 text-xs leading-relaxed"
              style={{
                backgroundColor: 'var(--bg-page)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-secondary)',
              }}
            >
              <div className="mb-1.5 flex items-center justify-between font-mono text-[10px]">
                <span style={{ color: 'var(--accent)' }}>1-TAP WHATSAPP REMINDER</span>
                <span>Pending: ₹2,480</span>
              </div>
              <p>{KHATA_MESSAGES[khataLang]}</p>
            </div>
          </motion.div>

          {/* 4. Printing & Sharing + Inventory & Expenses (7 cols split into 2 nested cards or dual bento) */}
          <div className="grid gap-5 md:col-span-7 sm:grid-cols-2">
            {/* Printing & Sharing */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.14 }}
              className="flex flex-col justify-between rounded-3xl border p-6"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              <div>
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-2xl"
                  style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                >
                  <Bluetooth className="h-5 w-5" />
                </div>
                <h3 className="font-heading mt-4 text-xl font-bold">
                  Printing &amp; Sharing
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  Direct Bluetooth ESC/POS 80mm thermal printing, scannable ZXing UPI QR codes on
                  every bill, A4 PDF sharing, and automated Excel/CSV ledger exports.
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {[
                  { icon: Bluetooth, text: '80mm ESC/POS' },
                  { icon: QrCode, text: 'ZXing UPI QR' },
                  { icon: FileSpreadsheet, text: 'Excel Export' },
                ].map((chip) => {
                  const Icon = chip.icon;
                  return (
                    <span
                      key={chip.text}
                      className="inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-medium"
                      style={{
                        backgroundColor: 'var(--bg-page)',
                        borderColor: 'var(--border-subtle)',
                      }}
                    >
                      <Icon className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                      {chip.text}
                    </span>
                  );
                })}
              </div>
            </motion.div>

            {/* Inventory & Shop Expense Manager */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.18 }}
              className="flex flex-col justify-between rounded-3xl border p-6"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              <div>
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-2xl"
                  style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                >
                  <PackageCheck className="h-5 w-5" />
                </div>
                <h3 className="font-heading mt-4 text-xl font-bold">
                  Inventory &amp; Shop Expenses
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  Automatic stock deduction on every bill, low-stock alerts, and daily expense
                  logging across Rent, Electricity, Staff, Stock, and Transport.
                </p>
              </div>

              <div
                className="mt-5 space-y-2 rounded-2xl border p-3 text-xs"
                style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-subtle)' }}
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <Wallet className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                    Today&apos;s Expenses
                  </span>
                  <span className="font-mono font-bold">₹4,650</span>
                </div>
                <div className="flex flex-wrap gap-1.5 font-mono text-[10px]" style={{ color: 'var(--text-muted)' }}>
                  <span className="rounded px-1.5 py-0.5" style={{ backgroundColor: 'var(--bg-surface-2)' }}>
                    Rent
                  </span>
                  <span className="rounded px-1.5 py-0.5" style={{ backgroundColor: 'var(--bg-surface-2)' }}>
                    Electricity
                  </span>
                  <span className="rounded px-1.5 py-0.5" style={{ backgroundColor: 'var(--bg-surface-2)' }}>
                    Staff
                  </span>
                  <span className="rounded px-1.5 py-0.5" style={{ backgroundColor: 'var(--bg-surface-2)' }}>
                    Stock
                  </span>
                  <span className="rounded px-1.5 py-0.5" style={{ backgroundColor: 'var(--bg-surface-2)' }}>
                    Transport
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
