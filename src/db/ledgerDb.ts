import { SHOP_PRESETS } from '../data/presets';
import type {
  DbCustomer,
  DbExpense,
  DbHeldCart,
  DbInvoice,
  DbProduct,
  DbShopSettings,
} from './types';

const DB_NAME = 'ledgerbill_db';
const DB_VERSION = 1;

export const STORE_NAMES = [
  'products',
  'customers',
  'invoices',
  'expenses',
  'held_carts',
  'settings',
] as const;

export type StoreName = (typeof STORE_NAMES)[number];

export const DEFAULT_SHOP_SETTINGS: DbShopSettings = {
  id: 'primary',
  shopName: 'LedgerBill Mart',
  subtitle: 'General / Kirana Store',
  gstin: '24AABCL4829M1Z5',
  phone: '+91 98250 44120',
  address: 'Shop 14, Sardar Patel Market, Ahmedabad, Gujarat',
  upiId: 'ledgerbill@okaxis',
  activePresetId: 'kirana',
  byokProvider: 'gemini',
  byokApiKey: '',
  supabaseUrl: '',
  supabaseAnonKey: '',
};

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);

    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains('products')) {
        db.createObjectStore('products', { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains('customers')) {
        db.createObjectStore('customers', { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains('invoices')) {
        db.createObjectStore('invoices', { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains('expenses')) {
        db.createObjectStore('expenses', { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains('held_carts')) {
        db.createObjectStore('held_carts', { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains('settings')) {
        db.createObjectStore('settings', { keyPath: 'id' });
      }
    };

    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

function txDone(tx: IDBTransaction): Promise<void> {
  return new Promise((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error);
  });
}

export async function getAllRecords<T>(store: StoreName): Promise<T[]> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(store, 'readonly');
    const req = tx.objectStore(store).getAll();
    req.onsuccess = () => resolve((req.result as T[]) ?? []);
    req.onerror = () => reject(req.error);
  });
}

export async function putRecord<T>(store: StoreName, value: T): Promise<void> {
  const db = await openDb();
  const tx = db.transaction(store, 'readwrite');
  tx.objectStore(store).put(value);
  await txDone(tx);
}

export async function putManyRecords<T>(store: StoreName, values: T[]): Promise<void> {
  const db = await openDb();
  const tx = db.transaction(store, 'readwrite');
  const os = tx.objectStore(store);
  values.forEach((v) => os.put(v));
  await txDone(tx);
}

export async function deleteRecord(store: StoreName, id: string): Promise<void> {
  const db = await openDb();
  const tx = db.transaction(store, 'readwrite');
  tx.objectStore(store).delete(id);
  await txDone(tx);
}

export async function clearStore(store: StoreName): Promise<void> {
  const db = await openDb();
  const tx = db.transaction(store, 'readwrite');
  tx.objectStore(store).clear();
  await txDone(tx);
}

export function uid(prefix: string): string {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

export function buildProductsFromPreset(presetId: string): DbProduct[] {
  const preset = SHOP_PRESETS.find((p) => p.id === presetId) ?? SHOP_PRESETS[0];
  const now = new Date().toISOString();
  return preset.items.map((item, idx) => ({
    id: `${preset.id}_${idx + 1}`,
    name: item.name,
    unit: item.unit,
    price: item.price,
    costPrice: Math.round(item.price * 0.82),
    gstRate: item.gstRate,
    hsn: item.hsn,
    stock: 25 + idx * 10,
    category: preset.shortName,
    updatedAt: now,
  }));
}

export async function ensureSeededDatabase(): Promise<{
  products: DbProduct[];
  customers: DbCustomer[];
  invoices: DbInvoice[];
  expenses: DbExpense[];
  heldCarts: DbHeldCart[];
  settings: DbShopSettings;
}> {
  let [products, customers, invoices, expenses, heldCarts, settingsList] =
    await Promise.all([
      getAllRecords<DbProduct>('products'),
      getAllRecords<DbCustomer>('customers'),
      getAllRecords<DbInvoice>('invoices'),
      getAllRecords<DbExpense>('expenses'),
      getAllRecords<DbHeldCart>('held_carts'),
      getAllRecords<DbShopSettings>('settings'),
    ]);

  let settings = settingsList[0];

  if (!settings) {
    settings = { ...DEFAULT_SHOP_SETTINGS };
    await putRecord('settings', settings);
  }

  if (products.length === 0) {
    products = buildProductsFromPreset(settings.activePresetId || 'kirana');
    await putManyRecords('products', products);
  }

  if (customers.length === 0) {
    const now = new Date().toISOString();
    customers = [
      { id: 'cust_walkin', name: 'Walk-in Customer', phone: '', createdAt: now },
      { id: 'cust_ramesh', name: 'Rameshbhai Patel', phone: '9825011223', createdAt: now },
      { id: 'cust_meera', name: 'Meera Joshi', phone: '9898044556', createdAt: now },
    ];
    await putManyRecords('customers', customers);
  }

  return { products, customers, invoices, expenses, heldCarts, settings };
}

export interface FullDbSnapshot {
  version: number;
  exportedAt: string;
  products: DbProduct[];
  customers: DbCustomer[];
  invoices: DbInvoice[];
  expenses: DbExpense[];
  held_carts: DbHeldCart[];
  settings: DbShopSettings[];
}

export async function exportDatabaseSnapshot(): Promise<FullDbSnapshot> {
  const [products, customers, invoices, expenses, held_carts, settings] =
    await Promise.all([
      getAllRecords<DbProduct>('products'),
      getAllRecords<DbCustomer>('customers'),
      getAllRecords<DbInvoice>('invoices'),
      getAllRecords<DbExpense>('expenses'),
      getAllRecords<DbHeldCart>('held_carts'),
      getAllRecords<DbShopSettings>('settings'),
    ]);

  return {
    version: DB_VERSION,
    exportedAt: new Date().toISOString(),
    products,
    customers,
    invoices,
    expenses,
    held_carts,
    settings,
  };
}

export async function importDatabaseSnapshot(snapshot: FullDbSnapshot): Promise<void> {
  await Promise.all(STORE_NAMES.map((s) => clearStore(s)));
  if (snapshot.products?.length) await putManyRecords('products', snapshot.products);
  if (snapshot.customers?.length) await putManyRecords('customers', snapshot.customers);
  if (snapshot.invoices?.length) await putManyRecords('invoices', snapshot.invoices);
  if (snapshot.expenses?.length) await putManyRecords('expenses', snapshot.expenses);
  if (snapshot.held_carts?.length) await putManyRecords('held_carts', snapshot.held_carts);
  if (snapshot.settings?.length) await putManyRecords('settings', snapshot.settings);
}
