import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, FileText, Printer, Receipt } from 'lucide-react';
import { INVOICE_TEMPLATES, SAMPLE_INVOICE_LINES } from '../data/templates';
import { formatINR } from '../utils/format';
import { UpiQrSvg } from './UpiQrSvg';

export const InvoiceTemplatesShowcase: React.FC = () => {
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>(
    'tally-ink-saver'
  );
  const [formatMode, setFormatMode] = useState<'A4' | '80MM'>('A4');

  const tpl =
    INVOICE_TEMPLATES.find((t) => t.id === selectedTemplateId) ??
    INVOICE_TEMPLATES[0];

  const subtotal = SAMPLE_INVOICE_LINES.reduce((s, l) => s + l.amount, 0);
  const gstTotal = SAMPLE_INVOICE_LINES.reduce(
    (s, l) => s + (l.amount * l.gstPct) / 100,
    0
  );
  const grandTotal = Math.round(subtotal + gstTotal);

  const fontClass =
    tpl.fontStyle === 'mono'
      ? 'font-mono'
      : tpl.fontStyle === 'serif'
      ? 'font-serif'
      : 'font-sans';

  return (
    <section className="py-16 sm:py-20" id="templates">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span
              className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs font-semibold"
              style={{
                backgroundColor: 'var(--accent-soft)',
                borderColor: 'var(--accent-border)',
                color: 'var(--accent)',
              }}
            >
              <Receipt className="h-3.5 w-3.5" />
              30+ BUILT-IN INVOICE TEMPLATES
            </span>
            <h2 className="font-heading mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Switch Between A4 Tax Invoices &amp; 80mm Thermal Slips
            </h2>
            <p className="mt-2 max-w-2xl text-sm sm:text-base" style={{ color: 'var(--text-secondary)' }}>
              Preview 8 signature LedgerBill layouts below—designed for ink economy, crisp GST
              compliance, and instant UPI QR payments.
            </p>
          </div>

          {/* A4 vs 80mm Format Toggle */}
          <div
            className="inline-flex self-start rounded-2xl border p-1 md:self-end"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <button
              type="button"
              onClick={() => setFormatMode('A4')}
              className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition-all cursor-pointer sm:text-sm"
              style={{
                backgroundColor: formatMode === 'A4' ? 'var(--accent)' : 'transparent',
                color: formatMode === 'A4' ? 'var(--accent-on)' : 'var(--text-secondary)',
              }}
            >
              <FileText className="h-4 w-4" />
              A4 Tax Invoice
            </button>
            <button
              type="button"
              onClick={() => setFormatMode('80MM')}
              className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition-all cursor-pointer sm:text-sm"
              style={{
                backgroundColor: formatMode === '80MM' ? 'var(--accent)' : 'transparent',
                color: formatMode === '80MM' ? 'var(--accent-on)' : 'var(--text-secondary)',
              }}
            >
              <Printer className="h-4 w-4" />
              80mm Thermal POS
            </button>
          </div>
        </div>

        <div className="mt-8 grid gap-7 lg:grid-cols-12">
          {/* Template Selector List */}
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {INVOICE_TEMPLATES.map((item) => {
              const active = item.id === tpl.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedTemplateId(item.id)}
                  className="flex items-center justify-between gap-3 rounded-2xl border p-3.5 text-left transition-all cursor-pointer"
                  style={{
                    backgroundColor: active ? 'var(--accent-soft)' : 'var(--bg-surface)',
                    borderColor: active ? 'var(--accent-border)' : 'var(--border-subtle)',
                  }}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="h-8 w-8 shrink-0 rounded-xl border shadow-sm"
                      style={{
                        backgroundColor: item.headerBg,
                        borderColor: item.accentColor,
                      }}
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-heading text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                          {item.name}
                        </span>
                        <span
                          className="rounded-full px-2 py-0.5 font-mono text-[10px]"
                          style={{
                            backgroundColor: 'var(--bg-surface-2)',
                            color: 'var(--text-muted)',
                          }}
                        >
                          {item.category}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs line-clamp-1" style={{ color: 'var(--text-secondary)' }}>
                        {item.description}
                      </p>
                    </div>
                  </div>
                  {active && (
                    <span
                      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full"
                      style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-on)' }}
                    >
                      <Check className="h-3.5 w-3.5" />
                    </span>
                  )}
                </button>
              );
            })}
            <p className="px-1 pt-1 font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
              + 22 more regional, pharmacy, wholesale &amp; compact thermal templates included in APK.
            </p>
          </div>

          {/* Live Invoice Paper Preview */}
          <div className="flex items-start justify-center lg:col-span-7">
            <motion.div
              key={`${tpl.id}-${formatMode}`}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              className={`w-full overflow-hidden rounded-2xl border shadow-2xl ${fontClass} ${
                formatMode === '80MM' ? 'max-w-[350px]' : 'max-w-full'
              }`}
              style={{
                backgroundColor: tpl.paperBg,
                borderColor: tpl.borderColor,
                color: tpl.inkColor,
              }}
            >
              {formatMode === 'A4' ? (
                /* A4 TAX INVOICE LAYOUT */
                <div>
                  {/* Header Banner */}
                  <div
                    className="flex flex-wrap items-start justify-between gap-4 border-b px-6 py-5"
                    style={{
                      backgroundColor: tpl.headerBg,
                      color: tpl.headerText,
                      borderColor: tpl.borderColor,
                    }}
                  >
                    <div>
                      <span
                        className="inline-block rounded px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider"
                        style={{
                          border: `1px solid ${tpl.inkSaver ? '#000000' : 'rgba(255,255,255,0.35)'}`,
                        }}
                      >
                        {tpl.badgeText}
                      </span>
                      <h3 className="mt-2 text-lg font-extrabold tracking-tight sm:text-xl">
                        SHREE GANESH ENTERPRISES
                      </h3>
                      <p className="mt-0.5 text-xs opacity-90">
                        Shop 14, Sardar Patel Market, Ahmedabad, Gujarat 380001
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] opacity-90">
                        GSTIN: 24AABCL4829M1Z5 • Ph: +91 98250 44120
                      </p>
                    </div>

                    <div className="text-left font-mono text-xs sm:text-right">
                      <div className="text-[11px] opacity-80">Invoice No.</div>
                      <div className="text-sm font-bold">LB-2026-0849</div>
                      <div className="mt-1 text-[11px] opacity-80">Date: 18 Dec 2026</div>
                      <div className="text-[11px] opacity-80">State: 24 - Gujarat</div>
                    </div>
                  </div>

                  {/* Bill To Strip */}
                  <div
                    className="flex flex-wrap justify-between gap-3 border-b px-6 py-3 text-xs"
                    style={{ borderColor: tpl.borderColor }}
                  >
                    <div>
                      <span className="font-semibold uppercase tracking-wider" style={{ color: tpl.mutedInk }}>
                        Billed To:{' '}
                      </span>
                      <span className="font-bold">Patel Supermart &amp; Provision</span>
                      <span className="ml-2 font-mono text-[11px]" style={{ color: tpl.mutedInk }}>
                        (GSTIN: 24AAACR9921F1Z2)
                      </span>
                    </div>
                    <div className="font-mono text-[11px]" style={{ color: tpl.mutedInk }}>
                      Payment: UPI / Verified
                    </div>
                  </div>

                  {/* Line Items Table */}
                  <div className="overflow-x-auto px-6 py-4">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr
                          className="border-y"
                          style={{
                            backgroundColor: tpl.tableHeaderBg,
                            borderColor: tpl.borderColor,
                          }}
                        >
                          <th className="py-2 pl-2 font-semibold">#</th>
                          <th className="py-2 font-semibold">Item Description</th>
                          <th className="py-2 font-mono font-semibold">HSN</th>
                          <th className="py-2 font-semibold">Qty</th>
                          <th className="py-2 text-right font-semibold">Rate</th>
                          <th className="py-2 text-right font-semibold">GST</th>
                          <th className="py-2 pr-2 text-right font-semibold">Amount</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y" style={{ borderColor: tpl.borderColor }}>
                        {SAMPLE_INVOICE_LINES.map((line, i) => (
                          <tr key={line.name} style={{ borderColor: tpl.borderColor }}>
                            <td className="py-2.5 pl-2 font-mono">{i + 1}</td>
                            <td className="py-2.5 font-medium">{line.name}</td>
                            <td className="py-2.5 font-mono text-[11px]" style={{ color: tpl.mutedInk }}>
                              {line.hsn}
                            </td>
                            <td className="py-2.5">{line.qty}</td>
                            <td className="py-2.5 text-right font-mono">{formatINR(line.rate)}</td>
                            <td className="py-2.5 text-right font-mono">{line.gstPct}%</td>
                            <td className="py-2.5 pr-2 text-right font-mono font-semibold">
                              {formatINR(line.amount)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Totals + QR Footer */}
                  <div
                    className="flex flex-wrap items-center justify-between gap-4 border-t px-6 py-4"
                    style={{
                      backgroundColor: tpl.tableHeaderBg,
                      borderColor: tpl.borderColor,
                    }}
                  >
                    <div className="flex items-center gap-3">
                      <div className="rounded-lg border bg-white p-1.5" style={{ borderColor: tpl.borderColor }}>
                        <UpiQrSvg
                          value={`upi://pay?pa=ganesh@okaxis&am=${grandTotal}`}
                          size={64}
                          fgColor={tpl.inkColor}
                        />
                      </div>
                      <div className="text-[11px]" style={{ color: tpl.mutedInk }}>
                        <div className="font-bold" style={{ color: tpl.inkColor }}>
                          Scan &amp; Pay via UPI
                        </div>
                        <div className="font-mono">ganesh@okaxis</div>
                        <div className="mt-1">Generated offline by LedgerBill v1.0</div>
                      </div>
                    </div>

                    <div className="min-w-[200px] space-y-1 text-xs">
                      <div className="flex justify-between" style={{ color: tpl.mutedInk }}>
                        <span>Taxable Subtotal</span>
                        <span className="font-mono">{formatINR(subtotal, true)}</span>
                      </div>
                      <div className="flex justify-between" style={{ color: tpl.mutedInk }}>
                        <span>CGST + SGST</span>
                        <span className="font-mono">{formatINR(gstTotal, true)}</span>
                      </div>
                      <div
                        className="flex justify-between border-t pt-1.5 text-sm font-extrabold"
                        style={{ borderColor: tpl.borderColor }}
                      >
                        <span>Grand Total</span>
                        <span className="font-mono" style={{ color: tpl.accentColor }}>
                          {formatINR(grandTotal)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                /* 80MM THERMAL POS RECEIPT LAYOUT */
                <div className="p-5 font-mono text-[11px] leading-snug">
                  <div className="border-b border-dashed pb-3 text-center" style={{ borderColor: tpl.borderColor }}>
                    <div
                      className="mx-auto mb-1.5 inline-block rounded px-2 py-0.5 text-[9px] font-bold"
                      style={{
                        backgroundColor: tpl.headerBg,
                        color: tpl.headerText,
                        border: tpl.inkSaver ? '1px solid #000' : 'none',
                      }}
                    >
                      {tpl.name.toUpperCase()} • 80MM
                    </div>
                    <div className="text-sm font-extrabold">SHREE GANESH KIRANA</div>
                    <div style={{ color: tpl.mutedInk }}>Sardar Patel Market, Ahmedabad</div>
                    <div style={{ color: tpl.mutedInk }}>GSTIN: 24AABCL4829M1Z5</div>
                  </div>

                  <div className="flex justify-between border-b border-dashed py-2 text-[10px]" style={{ borderColor: tpl.borderColor }}>
                    <span>Bill: #LB-0849</span>
                    <span>18/12/26 17:25</span>
                  </div>

                  <div className="space-y-2 border-b border-dashed py-2.5" style={{ borderColor: tpl.borderColor }}>
                    <div className="flex justify-between font-bold">
                      <span>ITEM / HSN</span>
                      <span>AMT (₹)</span>
                    </div>
                    {SAMPLE_INVOICE_LINES.map((line) => (
                      <div key={line.name}>
                        <div className="flex justify-between font-semibold">
                          <span className="pr-2">{line.name}</span>
                          <span>{line.amount.toFixed(2)}</span>
                        </div>
                        <div className="text-[10px]" style={{ color: tpl.mutedInk }}>
                          {line.qty} × ₹{line.rate} | HSN {line.hsn} | GST {line.gstPct}%
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-1 border-b border-dashed py-2.5" style={{ borderColor: tpl.borderColor }}>
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span>₹{subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>CGST + SGST</span>
                      <span>₹{gstTotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm font-extrabold">
                      <span>TOTAL PAYABLE</span>
                      <span>{formatINR(grandTotal)}</span>
                    </div>
                  </div>

                  <div className="flex flex-col items-center pt-3 text-center">
                    <UpiQrSvg
                      value={`upi://pay?pa=ganesh@okaxis&am=${grandTotal}`}
                      size={74}
                      fgColor={tpl.inkColor}
                    />
                    <div className="mt-1.5 text-[10px] font-bold">
                      SCAN TO PAY {formatINR(grandTotal)} VIA UPI
                    </div>
                    <div className="mt-1 text-[9px]" style={{ color: tpl.mutedInk }}>
                      Thank you! Visit Again • ESC/POS 80mm
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
