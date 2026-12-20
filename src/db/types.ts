export interface DbProduct {
  id: string;
  name: string;
  unit: string;
  price: number;
  costPrice: number;
  gstRate: number;
  hsn: string;
  stock: number;
  category: string;
  updatedAt: string;
}

export interface DbCustomer {
  id: string;
  name: string;
  phone: string;
  gstin?: string;
  notes?: string;
  createdAt: string;
}

export interface DbInvoiceLine {
  productId?: string;
  name: string;
  hsn: string;
  unit: string;
  qty: number;
  rate: number;
  gstRate: number;
  amount: number;
}

export type InvoiceStatus = 'paid' | 'pending' | 'overdue';

export interface DbInvoice {
  id: string;
  invoiceNo: string;
  customerId?: string;
  customerName: string;
  customerPhone?: string;
  gstEnabled: boolean;
  taxMode: 'CGST_SGST' | 'IGST';
  discount: number;
  subtotal: number;
  gstTotal: number;
  grandTotal: number;
  paidAmount: number;
  status: InvoiceStatus;
  paymentMethod: 'Cash' | 'UPI' | 'Khata' | 'Card';
  lines: DbInvoiceLine[];
  createdAt: string;
}

export interface DbExpense {
  id: string;
  title: string;
  category: 'Rent' | 'Electricity' | 'Staff' | 'Stock' | 'Transport' | 'Other';
  amount: number;
  notes?: string;
  createdAt: string;
}

export interface DbHeldCart {
  id: string;
  label: string;
  customerName: string;
  gstEnabled: boolean;
  lines: DbInvoiceLine[];
  createdAt: string;
}

export interface DbShopSettings {
  id: 'primary';
  shopName: string;
  subtitle: string;
  gstin: string;
  phone: string;
  address: string;
  upiId: string;
  activePresetId: string;
  byokProvider: 'gemini' | 'groq' | 'openrouter' | 'openai';
  byokApiKey: string;
  supabaseUrl: string;
  supabaseAnonKey: string;
  lastSyncedAt?: string;
}
