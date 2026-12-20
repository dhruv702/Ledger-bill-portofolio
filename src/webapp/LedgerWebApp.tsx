import React, { useCallback, useEffect, useState } from 'react';
import {
  ArrowLeft,
  BarChart3,
  Calculator,
  CloudCheck,
  Database,
  LayoutGrid,
  Moon,
  Package,
  Plus,
  ReceiptText,
  Settings,
  Store,
  Sun,
  TrendingUp,
} from 'lucide-react';
import type { ThemeMode } from '../data/constants';
import {
  buildProductsFromPreset,
  clearStore,
  deleteRecord,
  ensureSeededDatabase,
  putManyRecords,
  putRecord,
} from '../db/ledgerDb';
import type {
  DbCustomer,
  DbExpense,
  DbHeldCart,
  DbInvoice,
  DbInvoiceLine,
  DbProduct,
  DbShopSettings,
} from '../db/types';
import { BillsTab } from './BillsTab';
import { CatalogTab } from './CatalogTab';
import { HomeTab, type WebAppTab } from './HomeTab';
import { PosTab } from './PosTab';
import { PrintReceiptModal } from './PrintReceiptModal';
import { ReportsTab } from './ReportsTab';
import { SettingsTab } from './SettingsTab';

interface LedgerWebAppProps {
  mode: ThemeMode;
  onToggleMode: () => void;
  onExitToPortfolio: () => void;
}

export const LedgerWebApp: React.FC<LedgerWebAppProps> = ({
  mode,
  onToggleMode,
  onExitToPortfolio,
}) => {
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<WebAppTab>('home');
  const [products, setProducts] = useState<DbProduct[]>([]);
  const [customers, setCustomers] = useState<DbCustomer[]>([]);
  const [invoices, setInvoices] = useState<DbInvoice[]>([]);
  const [expenses, setExpenses] = useState<DbExpense[]>([]);
  const [heldCarts, setHeldCarts] = useState<DbHeldCart[]>([]);
  const [settings, setSettings] = useState<DbShopSettings | null>(null);
  const [posLines, setPosLines] = useState<DbInvoiceLine[]>([]);
  const [printInvoice, setPrintInvoice] = useState<DbInvoice | null>(null);

  const loadAllFromDb = useCallback(async () => {
    const data = await ensureSeededDatabase();
    setProducts(data.products);
    setCustomers(data.customers);
    setInvoices(data.invoices);
    setExpenses(data.expenses);
    setHeldCarts(data.heldCarts);
    setSettings(data.settings);
    setLoading(false);
  }, []);

  useEffect(() => {
    let active = true;
    ensureSeededDatabase().then((data) => {
      if (!active) return;
      setProducts(data.products);
      setCustomers(data.customers);
      setInvoices(data.invoices);
      setExpenses(data.expenses);
      setHeldCarts(data.heldCarts);
      setSettings(data.settings);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  const handleSaveInvoice = async (invoice: DbInvoice) => {
    await putRecord('invoices', invoice);
    // Deduct stock from catalog products
    const updatedProducts = [...products];
    for (const line of invoice.lines) {
      if (line.productId) {
        const idx = updatedProducts.findIndex((p) => p.id === line.productId);
        if (idx >= 0) {
          const nextProd = {
            ...updatedProducts[idx],
            stock: Math.max(0, updatedProducts[idx].stock - line.qty),
            updatedAt: new Date().toISOString(),
          };
          updatedProducts[idx] = nextProd;
          await putRecord('products', nextProd);
        }
      }
    }
    setProducts(updatedProducts);
    setInvoices((prev) => [invoice, ...prev]);
    setActiveTab('home');
  };

  const handleMarkPaid = async (invoice: DbInvoice) => {
    const updated: DbInvoice = {
      ...invoice,
      status: 'paid',
      paidAmount: invoice.grandTotal,
    };
    await putRecord('invoices', updated);
    setInvoices((prev) => prev.map((i) => (i.id === invoice.id ? updated : i)));
  };

  const handleDeleteInvoice = async (id: string) => {
    await deleteRecord('invoices', id);
    setInvoices((prev) => prev.filter((i) => i.id !== id));
  };

  const handleHoldCart = async (cart: DbHeldCart) => {
    await putRecord('held_carts', cart);
    setHeldCarts((prev) => [cart, ...prev]);
  };

  const handleResumeCart = async (cart: DbHeldCart) => {
    await deleteRecord('held_carts', cart.id);
    setHeldCarts((prev) => prev.filter((c) => c.id !== cart.id));
    setPosLines(cart.lines);
  };

  const handleAddCustomer = async (customer: DbCustomer) => {
    await putRecord('customers', customer);
    setCustomers((prev) => [...prev, customer]);
  };

  const handleSaveProduct = async (product: DbProduct) => {
    await putRecord('products', product);
    setProducts((prev) => [product, ...prev]);
  };

  const handleDeleteProduct = async (id: string) => {
    await deleteRecord('products', id);
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const handleLoadPreset = async (presetId: string) => {
    const presetItems = buildProductsFromPreset(presetId);
    await putManyRecords('products', presetItems);
    await loadAllFromDb();
  };

  const handleAddExpense = async (expense: DbExpense) => {
    await putRecord('expenses', expense);
    setExpenses((prev) => [expense, ...prev]);
  };

  const handleDeleteExpense = async (id: string) => {
    await deleteRecord('expenses', id);
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  };

  const handleSaveSettings = async (next: DbShopSettings) => {
    await putRecord('settings', next);
    setSettings(next);
  };

  const handleApplyRemoteData = async (remote: {
    products: DbProduct[];
    customers: DbCustomer[];
    invoices: DbInvoice[];
    expenses: DbExpense[];
  }) => {
    await Promise.all([
      clearStore('products'),
      clearStore('customers'),
      clearStore('invoices'),
      clearStore('expenses'),
    ]);
    if (remote.products.length) await putManyRecords('products', remote.products);
    if (remote.customers.length) await putManyRecords('customers', remote.customers);
    if (remote.invoices.length) await putManyRecords('invoices', remote.invoices);
    if (remote.expenses.length) await putManyRecords('expenses', remote.expenses);
    await loadAllFromDb();
  };

  if (loading || !settings) {
    return (
      <div className="flex min-h-screen items-center justify-center text-sm font-semibold">
        Loading LedgerBill IndexedDB...
      </div>
    );
  }

  const navItems: Array<{
    id: WebAppTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    { id: 'home', label: 'Home', icon: LayoutGrid },
    { id: 'pos', label: 'Quick Bill', icon: Calculator },
    { id: 'bills', label: 'Bills & Khata', icon: ReceiptText },
    { id: 'catalog', label: 'Catalog', icon: Package },
    { id: 'reports', label: 'Reports', icon: BarChart3 },
    { id: 'settings', label: 'DBMS & Sync', icon: Settings },
  ];

  return (
    <div className="min-h-screen pb-24 md:pb-10">
      {/* Top App Bar */}
      <header
        className="sticky top-0 z-40 border-b backdrop-blur-xl"
        style={{ backgroundColor: 'var(--bg-glass)', borderColor: 'var(--border-subtle)' }}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onExitToPortfolio}
              className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold cursor-pointer"
              style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Portfolio</span>
            </button>

            <div className="flex items-center gap-2.5">
              <div
                className="flex h-9 w-9 items-center justify-center rounded-xl border"
                style={{ backgroundColor: 'var(--bg-surface-2)', borderColor: 'var(--border-subtle)' }}
              >
                <Store className="h-4.5 w-4.5" />
              </div>
              <div>
                <div className="font-heading text-sm font-extrabold leading-tight sm:text-base">
                  {settings.shopName}
                </div>
                <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                  {settings.subtitle}
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('reports')}
              className="hidden items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-semibold sm:inline-flex cursor-pointer"
              style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
            >
              <TrendingUp className="h-3.5 w-3.5" />
              Profit
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('settings')}
              className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold cursor-pointer"
              style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
            >
              {settings.supabaseUrl ? (
                <CloudCheck className="h-3.5 w-3.5 text-emerald-600" />
              ) : (
                <Database className="h-3.5 w-3.5" />
              )}
              <span>{settings.supabaseUrl ? 'IDB + Cloud' : 'Free IDB'}</span>
            </button>

            <button
              type="button"
              onClick={onToggleMode}
              aria-label="Toggle Light/Dark Mode"
              className="flex h-9 w-9 items-center justify-center rounded-full border cursor-pointer"
              style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
            >
              {mode === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Adaptive Shell: Navigation Rail on md+ / Content Area */}
      <div className="mx-auto grid max-w-7xl gap-6 px-4 pt-6 sm:px-6 md:grid-cols-12">
        {/* Desktop / Tablet Navigation Rail */}
        <aside className="hidden md:col-span-3 md:block lg:col-span-2">
          <div
            className="sticky top-20 space-y-1.5 rounded-3xl border p-2.5"
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
          >
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className="flex w-full items-center gap-2.5 rounded-2xl px-3.5 py-2.5 text-left text-xs font-bold transition-all cursor-pointer"
                  style={{
                    backgroundColor: active ? '#141416' : 'transparent',
                    color: active ? '#ffffff' : 'var(--text-secondary)',
                  }}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Active Screen */}
        <main className="md:col-span-9 lg:col-span-10">
          {activeTab === 'home' && (
            <HomeTab
              settings={settings}
              products={products}
              invoices={invoices}
              heldCount={heldCarts.length}
              onNavigate={setActiveTab}
              onAddParsedLinesToPos={(parsed) => {
                setPosLines((prev) => [...prev, ...parsed]);
                setActiveTab('pos');
              }}
              onQuickExpense={() => setActiveTab('reports')}
            />
          )}

          {activeTab === 'pos' && (
            <PosTab
              products={products}
              customers={customers}
              heldCarts={heldCarts}
              settings={settings}
              lines={posLines}
              setLines={setPosLines}
              onSaveInvoice={handleSaveInvoice}
              onHoldCart={handleHoldCart}
              onResumeCart={handleResumeCart}
              onAddCustomer={handleAddCustomer}
              onPrintInvoice={setPrintInvoice}
            />
          )}

          {activeTab === 'bills' && (
            <BillsTab
              invoices={invoices}
              customers={customers}
              shopName={settings.shopName}
              upiId={settings.upiId}
              onMarkPaid={handleMarkPaid}
              onDeleteInvoice={handleDeleteInvoice}
              onAddCustomer={handleAddCustomer}
              onPrintInvoice={setPrintInvoice}
            />
          )}

          {activeTab === 'catalog' && (
            <CatalogTab
              products={products}
              onSaveProduct={handleSaveProduct}
              onDeleteProduct={handleDeleteProduct}
              onLoadPreset={handleLoadPreset}
            />
          )}

          {activeTab === 'reports' && (
            <ReportsTab
              invoices={invoices}
              expenses={expenses}
              onAddExpense={handleAddExpense}
              onDeleteExpense={handleDeleteExpense}
            />
          )}

          {activeTab === 'settings' && (
            <SettingsTab
              settings={settings}
              counts={{
                products: products.length,
                invoices: invoices.length,
                customers: customers.length,
                expenses: expenses.length,
                heldCarts: heldCarts.length,
              }}
              data={{ products, customers, invoices, expenses, heldCarts }}
              onSaveSettings={handleSaveSettings}
              onReloadDb={loadAllFromDb}
              onApplyRemoteData={handleApplyRemoteData}
            />
          )}
        </main>
      </div>

      {/* Floating + New Bill FAB on Home tab */}
      {activeTab === 'home' && (
        <button
          type="button"
          onClick={() => setActiveTab('pos')}
          className="fixed bottom-20 right-5 z-30 inline-flex items-center gap-2 rounded-2xl bg-[#141416] px-5 py-3.5 text-sm font-bold text-white shadow-xl transition-transform hover:scale-105 md:bottom-6 cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>New Bill</span>
        </button>
      )}

      {/* Mobile Bottom Navigation Bar */}
      <nav
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t px-1 py-2 md:hidden"
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
      >
        {[
          { id: 'home' as const, label: 'Home', icon: LayoutGrid },
          { id: 'bills' as const, label: 'Bills', icon: ReceiptText },
          { id: 'pos' as const, label: 'POS', icon: Calculator },
          { id: 'catalog' as const, label: 'Catalog', icon: Package },
          { id: 'settings' as const, label: 'DBMS', icon: Settings },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className="flex flex-col items-center gap-0.5 cursor-pointer"
            >
              <div
                className="flex h-7 w-11 items-center justify-center rounded-full"
                style={{
                  backgroundColor: active ? 'var(--bg-surface-2)' : 'transparent',
                  color: active ? 'var(--text-primary)' : 'var(--text-muted)',
                }}
              >
                <Icon className="h-4 w-4" />
              </div>
              <span
                className="text-[10px] font-semibold"
                style={{ color: active ? 'var(--text-primary)' : 'var(--text-muted)' }}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Print Modal */}
      <PrintReceiptModal
        invoice={printInvoice}
        settings={settings}
        onClose={() => setPrintInvoice(null)}
      />
    </div>
  );
};
