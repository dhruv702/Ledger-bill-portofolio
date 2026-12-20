import React, { useState } from 'react';
import { FileText, Printer, X } from 'lucide-react';
import type { DbInvoice, DbShopSettings } from '../db/types';
import { formatINR } from '../utils/format';
import { UpiQrSvg } from '../components/UpiQrSvg';

interface PrintReceiptModalProps {
  invoice: DbInvoice | null;
  settings: DbShopSettings;
  onClose: () => void;
}

export const PrintReceiptModal: React.FC<PrintReceiptModalProps> = ({
  invoice,
  settings,
  onClose,
}) => {
  const [format, setFormat] = useState<'80MM' | 'A4'>('80MM');
  if (!invoice) return null;

  const upiString = `upi://pay?pa=${encodeURIComponent(settings.upiId)}&pn=${encodeURIComponent(
    settings.shopName
  )}&am=${invoice.grandTotal}&cu=INR&tn=${encodeURIComponent(invoice.invoiceNo)}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-5 text-zinc-950 shadow-2xl">
        {/* Controls (hidden during browser print) */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 pb-3 print:hidden">
          <div className="flex gap-1.5 rounded-xl bg-zinc-100 p-1">
            <button
              type="button"
              onClick={() => setFormat('80MM')}
              className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer"
              style={{
                backgroundColor: format === '80MM' ? '#141416' : 'transparent',
                color: format === '80MM' ? '#ffffff' : '#52525b',
              }}
            >
              <Printer className="h-3.5 w-3.5" />
              80mm Thermal
            </button>
            <button
              type="button"
              onClick={() => setFormat('A4')}
              className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer"
              style={{
                backgroundColor: format === 'A4' ? '#141416' : 'transparent',
                color: format === 'A4' ? '#ffffff' : '#52525b',
              }}
            >
              <FileText className="h-3.5 w-3.5" />
              A4 Tax Invoice
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#141416] px-4 py-2 text-xs font-bold text-white cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex h-8 w-8 items-center justify-center rounded-xl border border-zinc-200 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Printable Invoice Area */}
        <div
          className={`mx-auto border border-zinc-300 bg-white p-5 text-zinc-950 ${
            format === '80MM' ? 'max-w-[330px] font-mono text-[11px]' : 'w-full text-xs'
          }`}
        >
          <div className="border-b border-dashed border-zinc-400 pb-3 text-center">
            <div className="text-base font-extrabold uppercase">{settings.shopName}</div>
            <div className="text-zinc-600">{settings.address}</div>
            <div className="text-zinc-600">
              GSTIN: {settings.gstin} • {settings.phone}
            </div>
          </div>

          <div className="flex justify-between border-b border-dashed border-zinc-400 py-2">
            <span>Bill: {invoice.invoiceNo}</span>
            <span>{new Date(invoice.createdAt).toLocaleDateString()}</span>
          </div>
          <div className="border-b border-dashed border-zinc-400 py-1.5">
            Customer: <strong>{invoice.customerName}</strong> ({invoice.status.toUpperCase()})
          </div>

          <div className="space-y-1.5 border-b border-dashed border-zinc-400 py-2.5">
            {invoice.lines.map((line, i) => (
              <div key={`${line.name}-${i}`}>
                <div className="flex justify-between font-bold">
                  <span>{line.name}</span>
                  <span>{formatINR(line.amount, true)}</span>
                </div>
                <div className="text-[10px] text-zinc-600">
                  {line.qty} {line.unit} × ₹{line.rate} | HSN {line.hsn} | GST{' '}
                  {invoice.gstEnabled ? `${line.gstRate}%` : '0%'}
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-1 border-b border-dashed border-zinc-400 py-2.5">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>{formatINR(invoice.subtotal, true)}</span>
            </div>
            <div className="flex justify-between">
              <span>{invoice.taxMode === 'CGST_SGST' ? 'CGST + SGST' : 'IGST'}</span>
              <span>{formatINR(invoice.gstTotal, true)}</span>
            </div>
            {invoice.discount > 0 && (
              <div className="flex justify-between">
                <span>Discount</span>
                <span>-{formatINR(invoice.discount, true)}</span>
              </div>
            )}
            <div className="flex justify-between text-sm font-extrabold">
              <span>TOTAL</span>
              <span>{formatINR(invoice.grandTotal)}</span>
            </div>
          </div>

          <div className="flex flex-col items-center pt-3 text-center">
            <UpiQrSvg value={upiString} size={74} fgColor="#09090b" />
            <div className="mt-1.5 text-[10px] font-bold">
              PAY {formatINR(invoice.grandTotal)} VIA UPI ({settings.upiId})
            </div>
            <div className="mt-1 text-[9px] text-zinc-500">
              Generated offline by LedgerBill Web
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
