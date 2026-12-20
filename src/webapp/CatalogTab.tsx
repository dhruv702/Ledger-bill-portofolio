import React, { useState } from 'react';
import { Layers, Plus, Trash2 } from 'lucide-react';
import { SHOP_PRESETS } from '../data/presets';
import { uid } from '../db/ledgerDb';
import type { DbProduct } from '../db/types';
import { formatINR } from '../utils/format';

interface CatalogTabProps {
  products: DbProduct[];
  onSaveProduct: (product: DbProduct) => Promise<void>;
  onDeleteProduct: (id: string) => Promise<void>;
  onLoadPreset: (presetId: string) => Promise<void>;
}

export const CatalogTab: React.FC<CatalogTabProps> = ({
  products,
  onSaveProduct,
  onDeleteProduct,
  onLoadPreset,
}) => {
  const [name, setName] = useState('');
  const [unit, setUnit] = useState('pcs');
  const [price, setPrice] = useState('');
  const [gstRate, setGstRate] = useState('5');
  const [hsn, setHsn] = useState('');
  const [stock, setStock] = useState('25');
  const [selectedPreset, setSelectedPreset] = useState(SHOP_PRESETS[0].id);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    const numPrice = parseFloat(price);
    if (!name.trim() || Number.isNaN(numPrice)) return;
    await onSaveProduct({
      id: uid('prod'),
      name: name.trim(),
      unit: unit.trim() || 'pcs',
      price: numPrice,
      costPrice: Math.round(numPrice * 0.8),
      gstRate: parseFloat(gstRate) || 0,
      hsn: hsn.trim() || '9999',
      stock: parseFloat(stock) || 0,
      category: 'Custom',
      updatedAt: new Date().toISOString(),
    });
    setName('');
    setPrice('');
    setHsn('');
  };

  return (
    <div className="space-y-4">
      {/* Seed from 18 Shop Presets */}
      <div
        className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-4"
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
      >
        <div className="flex items-center gap-2 text-xs font-bold">
          <Layers className="h-4 w-4" />
          <span>Load Starter Items from 18 Shop Presets:</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={selectedPreset}
            onChange={(e) => setSelectedPreset(e.target.value)}
            className="rounded-xl border px-3 py-2 text-xs font-semibold outline-none"
            style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-subtle)' }}
          >
            {SHOP_PRESETS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.emoji} {p.name}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => onLoadPreset(selectedPreset)}
            className="rounded-xl bg-[#141416] px-4 py-2 text-xs font-bold text-white cursor-pointer"
          >
            Add Preset Items to DB
          </button>
        </div>
      </div>

      {/* Add Product Form */}
      <form
        onSubmit={handleAdd}
        className="grid gap-2.5 rounded-2xl border p-4 sm:grid-cols-6"
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
      >
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Product / Service Name"
          className="rounded-xl border px-3 py-2 text-xs outline-none sm:col-span-2"
          style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-subtle)' }}
        />
        <input
          type="number"
          required
          min="0"
          step="any"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="Price ₹"
          className="rounded-xl border px-3 py-2 font-mono text-xs outline-none"
          style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-subtle)' }}
        />
        <div className="flex gap-2">
          <input
            type="text"
            value={unit}
            onChange={(e) => setUnit(e.target.value)}
            placeholder="Unit"
            className="w-1/2 rounded-xl border px-2.5 py-2 font-mono text-xs outline-none"
            style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-subtle)' }}
          />
          <select
            value={gstRate}
            onChange={(e) => setGstRate(e.target.value)}
            className="w-1/2 rounded-xl border px-2 py-2 font-mono text-xs outline-none"
            style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-subtle)' }}
          >
            <option value="0">0%</option>
            <option value="3">3%</option>
            <option value="5">5%</option>
            <option value="12">12%</option>
            <option value="18">18%</option>
            <option value="28">28%</option>
          </select>
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            value={hsn}
            onChange={(e) => setHsn(e.target.value)}
            placeholder="HSN"
            className="w-1/2 rounded-xl border px-2.5 py-2 font-mono text-xs outline-none"
            style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-subtle)' }}
          />
          <input
            type="number"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            placeholder="Stock"
            className="w-1/2 rounded-xl border px-2.5 py-2 font-mono text-xs outline-none"
            style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-subtle)' }}
          />
        </div>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#141416] px-4 py-2 text-xs font-bold text-white cursor-pointer"
        >
          <Plus className="h-3.5 w-3.5" />
          Add Item
        </button>
      </form>

      {/* Catalog List */}
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((prod) => (
          <div
            key={prod.id}
            className="flex items-center justify-between gap-3 rounded-2xl border p-3.5"
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
          >
            <div className="min-w-0">
              <div className="truncate text-sm font-bold">{prod.name}</div>
              <div className="mt-0.5 font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>
                {formatINR(prod.price)}/{prod.unit} • GST {prod.gstRate}% • HSN {prod.hsn}
              </div>
              <div className="mt-1 font-mono text-[11px] font-semibold">
                In Stock: {prod.stock} {prod.unit}
              </div>
            </div>
            <button
              type="button"
              onClick={() => onDeleteProduct(prod.id)}
              title="Delete product"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border text-red-600 cursor-pointer"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
