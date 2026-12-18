export interface InvoiceTemplateStyle {
  id: string;
  name: string;
  category: string;
  description: string;
  headerBg: string;
  headerText: string;
  accentColor: string;
  borderColor: string;
  tableHeaderBg: string;
  paperBg: string;
  inkColor: string;
  mutedInk: string;
  badgeText: string;
  fontStyle: 'sans' | 'serif' | 'mono';
  inkSaver?: boolean;
}

export const INVOICE_TEMPLATES: InvoiceTemplateStyle[] = [
  {
    id: 'emerald-classic',
    name: 'Emerald Classic',
    category: 'Default Retail',
    description: 'Balanced Material-inspired green header with crisp GST breakup & QR block.',
    headerBg: '#065f46',
    headerText: '#ffffff',
    accentColor: '#10b981',
    borderColor: '#a7f3d0',
    tableHeaderBg: '#ecfdf5',
    paperBg: '#ffffff',
    inkColor: '#0f172a',
    mutedInk: '#475569',
    badgeText: 'TAX INVOICE',
    fontStyle: 'sans',
  },
  {
    id: 'vyapar-gst-grid',
    name: 'Vyapar GST Grid',
    category: 'Wholesale & B2B',
    description: 'Traditional bordered Indian trader grid with HSN column and CGST/SGST table.',
    headerBg: '#1e3a8a',
    headerText: '#ffffff',
    accentColor: '#2563eb',
    borderColor: '#93c5fd',
    tableHeaderBg: '#eff6ff',
    paperBg: '#ffffff',
    inkColor: '#111827',
    mutedInk: '#374151',
    badgeText: 'ORIGINAL FOR RECIPIENT',
    fontStyle: 'sans',
  },
  {
    id: 'swiss-minimalist',
    name: 'Swiss Minimalist',
    category: 'Boutique & Studio',
    description: 'Clean typographic hierarchy with generous whitespace and sharp hairline rules.',
    headerBg: '#f8fafc',
    headerText: '#0f172a',
    accentColor: '#0f172a',
    borderColor: '#cbd5e1',
    tableHeaderBg: '#f1f5f9',
    paperBg: '#ffffff',
    inkColor: '#0f172a',
    mutedInk: '#64748b',
    badgeText: 'INVOICE • GST',
    fontStyle: 'sans',
  },
  {
    id: 'tally-ink-saver',
    name: 'Tally Ink-Saver B&W',
    category: 'High-Volume Print',
    description: 'Zero solid fills—engineered for thermal heads & monochrome laser toner economy.',
    headerBg: '#ffffff',
    headerText: '#000000',
    accentColor: '#000000',
    borderColor: '#52525b',
    tableHeaderBg: '#f4f4f5',
    paperBg: '#ffffff',
    inkColor: '#000000',
    mutedInk: '#3f3f46',
    badgeText: 'CASH / CREDIT MEMO',
    fontStyle: 'mono',
    inkSaver: true,
  },
  {
    id: 'shubh-vermilion',
    name: 'Shubh Vermilion',
    category: 'Festive & Kirana',
    description: 'Auspicious saffron-sindoor masthead tailored for traditional Indian traders.',
    headerBg: '#9a3412',
    headerText: '#fff7ed',
    accentColor: '#ea580c',
    borderColor: '#fed7aa',
    tableHeaderBg: '#fff7ed',
    paperBg: '#fffdf9',
    inkColor: '#271308',
    mutedInk: '#7c2d12',
    badgeText: 'SHUBH LABH • GST',
    fontStyle: 'sans',
  },
  {
    id: 'royal-jeweller',
    name: 'Royal Jeweller',
    category: 'Gold & Luxury',
    description: 'Regal obsidian & champagne gold accents for hallmark jewellery & luxury showrooms.',
    headerBg: '#1c1917',
    headerText: '#fef3c7',
    accentColor: '#b45309',
    borderColor: '#fcd34d',
    tableHeaderBg: '#fefce8',
    paperBg: '#fffef7',
    inkColor: '#1c1917',
    mutedInk: '#57534e',
    badgeText: 'HALLMARK GST BILL',
    fontStyle: 'serif',
  },
  {
    id: 'clinical-clean',
    name: 'Clinical Clean',
    category: 'Pharmacy & Medical',
    description: 'High-legibility cyan medical layout highlighting batch/HSN & medicine GST.',
    headerBg: '#0e7490',
    headerText: '#ffffff',
    accentColor: '#0891b2',
    borderColor: '#a5f3fc',
    tableHeaderBg: '#ecfeff',
    paperBg: '#ffffff',
    inkColor: '#0f172a',
    mutedInk: '#475569',
    badgeText: 'PHARMACY TAX BILL',
    fontStyle: 'sans',
  },
  {
    id: 'salon-noir',
    name: 'Salon Noir',
    category: 'Salon & Lifestyle',
    description: 'Sleek charcoal-plum editorial slip crafted for salons, cafes, and modern studios.',
    headerBg: '#18181b',
    headerText: '#f4f4f5',
    accentColor: '#a855f7',
    borderColor: '#d8b4fe',
    tableHeaderBg: '#faf5ff',
    paperBg: '#ffffff',
    inkColor: '#18181b',
    mutedInk: '#52525b',
    badgeText: 'SERVICE RECEIPT',
    fontStyle: 'sans',
  },
];

export interface SampleInvoiceLine {
  name: string;
  hsn: string;
  qty: string;
  rate: number;
  gstPct: number;
  amount: number;
}

export const SAMPLE_INVOICE_LINES: SampleInvoiceLine[] = [
  { name: 'India Gate Basmati Classic 5kg', hsn: '1006', qty: '2 Bag', rate: 640, gstPct: 5, amount: 1280 },
  { name: 'Fortune Sunlite Oil 1L Pouch', hsn: '1512', qty: '4 Ltr', rate: 148, gstPct: 5, amount: 592 },
  { name: 'Surf Excel Matic Front Load 2kg', hsn: '3402', qty: '1 Pkt', rate: 410, gstPct: 18, amount: 410 },
  { name: 'Tata Tea Gold Leaf Pack 500g', hsn: '0902', qty: '2 Pkt', rate: 265, gstPct: 5, amount: 530 },
];
