import type { DbCustomer, DbExpense, DbInvoice, DbProduct } from './types';

export const SUPABASE_SQL_SCHEMA = `-- Run this in your FREE Supabase Project -> SQL Editor
create table if not exists lb_products (
  id text primary key,
  name text not null,
  unit text not null,
  price numeric not null,
  cost_price numeric not null default 0,
  gst_rate numeric not null default 0,
  hsn text not null default '',
  stock numeric not null default 0,
  category text not null default 'General',
  updated_at timestamptz default now()
);

create table if not exists lb_customers (
  id text primary key,
  name text not null,
  phone text default '',
  gstin text default '',
  notes text default '',
  created_at timestamptz default now()
);

create table if not exists lb_invoices (
  id text primary key,
  invoice_no text not null,
  customer_id text,
  customer_name text not null,
  customer_phone text default '',
  gst_enabled boolean default true,
  tax_mode text default 'CGST_SGST',
  discount numeric default 0,
  subtotal numeric not null,
  gst_total numeric not null,
  grand_total numeric not null,
  paid_amount numeric not null,
  status text not null,
  payment_method text not null,
  lines jsonb not null default '[]'::jsonb,
  created_at timestamptz default now()
);

create table if not exists lb_expenses (
  id text primary key,
  title text not null,
  category text not null,
  amount numeric not null,
  notes text default '',
  created_at timestamptz default now()
);

-- Enable Row Level Security & open anon policy for personal quick-sync (restrict with Auth for multi-user)
alter table lb_products enable row level security;
alter table lb_customers enable row level security;
alter table lb_invoices enable row level security;
alter table lb_expenses enable row level security;

create policy "allow_all_products" on lb_products for all using (true) with check (true);
create policy "allow_all_customers" on lb_customers for all using (true) with check (true);
create policy "allow_all_invoices" on lb_invoices for all using (true) with check (true);
create policy "allow_all_expenses" on lb_expenses for all using (true) with check (true);`;

function cleanBaseUrl(url: string): string {
  return url.trim().replace(/\/+$/, '');
}

function buildHeaders(anonKey: string): HeadersInit {
  return {
    apikey: anonKey.trim(),
    Authorization: `Bearer ${anonKey.trim()}`,
    'Content-Type': 'application/json',
    Prefer: 'resolution=merge-duplicates,return=minimal',
  };
}

export async function testSupabaseConnection(
  url: string,
  anonKey: string
): Promise<{ ok: boolean; message: string }> {
  const base = cleanBaseUrl(url);
  if (!base || !anonKey.trim()) {
    return { ok: false, message: 'Enter both Supabase URL and Anon Key.' };
  }
  try {
    const res = await fetch(`${base}/rest/v1/lb_products?select=id&limit=1`, {
      headers: buildHeaders(anonKey),
    });
    if (res.ok) {
      return { ok: true, message: 'Connected to Supabase PostgreSQL!' };
    }
    const text = await res.text();
    return {
      ok: false,
      message: `HTTP ${res.status}: ${text.slice(0, 140) || 'Run the SQL schema first.'}`,
    };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : 'Network error connecting to Supabase.',
    };
  }
}

export async function pushAllToSupabase(
  url: string,
  anonKey: string,
  data: {
    products: DbProduct[];
    customers: DbCustomer[];
    invoices: DbInvoice[];
    expenses: DbExpense[];
  }
): Promise<void> {
  const base = cleanBaseUrl(url);
  const headers = buildHeaders(anonKey);

  const upsert = async (table: string, rows: unknown[]) => {
    if (rows.length === 0) return;
    const res = await fetch(`${base}/rest/v1/${table}`, {
      method: 'POST',
      headers,
      body: JSON.stringify(rows),
    });
    if (!res.ok) {
      const msg = await res.text();
      throw new Error(`${table}: ${res.status} ${msg}`);
    }
  };

  await upsert(
    'lb_products',
    data.products.map((p) => ({
      id: p.id,
      name: p.name,
      unit: p.unit,
      price: p.price,
      cost_price: p.costPrice,
      gst_rate: p.gstRate,
      hsn: p.hsn,
      stock: p.stock,
      category: p.category,
      updated_at: p.updatedAt,
    }))
  );

  await upsert(
    'lb_customers',
    data.customers.map((c) => ({
      id: c.id,
      name: c.name,
      phone: c.phone,
      gstin: c.gstin ?? '',
      notes: c.notes ?? '',
      created_at: c.createdAt,
    }))
  );

  await upsert(
    'lb_invoices',
    data.invoices.map((i) => ({
      id: i.id,
      invoice_no: i.invoiceNo,
      customer_id: i.customerId ?? null,
      customer_name: i.customerName,
      customer_phone: i.customerPhone ?? '',
      gst_enabled: i.gstEnabled,
      tax_mode: i.taxMode,
      discount: i.discount,
      subtotal: i.subtotal,
      gst_total: i.gstTotal,
      grand_total: i.grandTotal,
      paid_amount: i.paidAmount,
      status: i.status,
      payment_method: i.paymentMethod,
      lines: i.lines,
      created_at: i.createdAt,
    }))
  );

  await upsert(
    'lb_expenses',
    data.expenses.map((e) => ({
      id: e.id,
      title: e.title,
      category: e.category,
      amount: e.amount,
      notes: e.notes ?? '',
      created_at: e.createdAt,
    }))
  );
}

export async function pullAllFromSupabase(
  url: string,
  anonKey: string
): Promise<{
  products: DbProduct[];
  customers: DbCustomer[];
  invoices: DbInvoice[];
  expenses: DbExpense[];
}> {
  const base = cleanBaseUrl(url);
  const headers = buildHeaders(anonKey);

  const fetchTable = async <T>(table: string): Promise<T[]> => {
    const res = await fetch(`${base}/rest/v1/${table}?select=*`, { headers });
    if (!res.ok) {
      throw new Error(`${table}: ${res.status} ${await res.text()}`);
    }
    return (await res.json()) as T[];
  };

  interface SupaProduct {
    id: string;
    name: string;
    unit: string;
    price: number;
    cost_price: number;
    gst_rate: number;
    hsn: string;
    stock: number;
    category: string;
    updated_at: string;
  }
  interface SupaCustomer {
    id: string;
    name: string;
    phone: string;
    gstin?: string;
    notes?: string;
    created_at: string;
  }
  interface SupaInvoice {
    id: string;
    invoice_no: string;
    customer_id?: string;
    customer_name: string;
    customer_phone?: string;
    gst_enabled: boolean;
    tax_mode: 'CGST_SGST' | 'IGST';
    discount: number;
    subtotal: number;
    gst_total: number;
    grand_total: number;
    paid_amount: number;
    status: 'paid' | 'pending' | 'overdue';
    payment_method: 'Cash' | 'UPI' | 'Khata' | 'Card';
    lines: DbInvoice['lines'];
    created_at: string;
  }
  interface SupaExpense {
    id: string;
    title: string;
    category: DbExpense['category'];
    amount: number;
    notes?: string;
    created_at: string;
  }

  const [rawProducts, rawCustomers, rawInvoices, rawExpenses] = await Promise.all([
    fetchTable<SupaProduct>('lb_products'),
    fetchTable<SupaCustomer>('lb_customers'),
    fetchTable<SupaInvoice>('lb_invoices'),
    fetchTable<SupaExpense>('lb_expenses'),
  ]);

  return {
    products: rawProducts.map((p) => ({
      id: p.id,
      name: p.name,
      unit: p.unit,
      price: Number(p.price),
      costPrice: Number(p.cost_price ?? 0),
      gstRate: Number(p.gst_rate ?? 0),
      hsn: p.hsn ?? '',
      stock: Number(p.stock ?? 0),
      category: p.category ?? 'General',
      updatedAt: p.updated_at ?? new Date().toISOString(),
    })),
    customers: rawCustomers.map((c) => ({
      id: c.id,
      name: c.name,
      phone: c.phone ?? '',
      gstin: c.gstin,
      notes: c.notes,
      createdAt: c.created_at ?? new Date().toISOString(),
    })),
    invoices: rawInvoices.map((i) => ({
      id: i.id,
      invoiceNo: i.invoice_no,
      customerId: i.customer_id,
      customerName: i.customer_name,
      customerPhone: i.customer_phone,
      gstEnabled: Boolean(i.gst_enabled),
      taxMode: i.tax_mode ?? 'CGST_SGST',
      discount: Number(i.discount ?? 0),
      subtotal: Number(i.subtotal),
      gstTotal: Number(i.gst_total),
      grandTotal: Number(i.grand_total),
      paidAmount: Number(i.paid_amount),
      status: i.status,
      paymentMethod: i.payment_method,
      lines: i.lines ?? [],
      createdAt: i.created_at ?? new Date().toISOString(),
    })),
    expenses: rawExpenses.map((e) => ({
      id: e.id,
      title: e.title,
      category: e.category,
      amount: Number(e.amount),
      notes: e.notes,
      createdAt: e.created_at ?? new Date().toISOString(),
    })),
  };
}
