export type AiToolCategory =
  | 'All'
  | 'Vision & OCR'
  | 'Voice & Text'
  | 'Insights & Khata'
  | 'Tax & Catalog';

export interface AiToolItem {
  id: number;
  title: string;
  shortTag: string;
  category: Exclude<AiToolCategory, 'All'>;
  iconName:
    | 'Camera'
    | 'Mic'
    | 'FileText'
    | 'PackagePlus'
    | 'Receipt'
    | 'Sunset'
    | 'TrendingUp'
    | 'Sparkles'
    | 'Scale'
    | 'Languages'
    | 'MessageCircle'
    | 'Bot';
  summary: string;
  indianUseCase: string;
  inputSample: string;
  outputSample: string;
  offlineFallback: string;
}

export const AI_TOOL_CATEGORIES: AiToolCategory[] = [
  'All',
  'Vision & OCR',
  'Voice & Text',
  'Insights & Khata',
  'Tax & Catalog',
];

export const AI_TOOLS: AiToolItem[] = [
  {
    id: 1,
    title: 'Multi-Photo Product Scanner',
    shortTag: '1–10 Photos + Barcode',
    category: 'Vision & OCR',
    iconName: 'Camera',
    summary:
      'Snap 1–10 shelf or counter photos at once. Combines CameraX + ML Kit barcode, OpenFoodFacts lookup, and fuzzy local catalog matching.',
    indianUseCase: 'Bulk-add 8 packets on counter without scanning one-by-one.',
    inputSample: '3 photos: Parle-G 800g, Maggie 4-pack, Barcode 8901058851304',
    outputSample: 'Matched 3 catalog SKUs → Cart ₹218 (5% GST auto-applied)',
    offlineFallback: 'ML Kit barcode + fuzzy local SQLite match works 100% offline',
  },
  {
    id: 2,
    title: 'Multilingual Voice Billing',
    shortTag: 'Hindi • Gujarati • Hinglish',
    category: 'Voice & Text',
    iconName: 'Mic',
    summary:
      'Speak naturally at the counter in Hindi, Gujarati, Hinglish, or English—AI parses quantities, loose weights, and adds items straight to the active bill.',
    indianUseCase: 'Hands messy with flour or vegetables? Speak & print in 4 seconds.',
    inputSample: '"Be kilo khand, ek Amul butter 500g, aur aadha kilo moong dal"',
    outputSample: 'Sugar 2kg (₹90) + Amul Butter 500g (₹285) + Moong Dal 0.5kg (₹68)',
    offlineFallback: 'On-device Android speech recognizer + local fuzzy matcher',
  },
  {
    id: 3,
    title: 'Handwritten Multi-Parchi Reader',
    shortTag: 'Stage-2 OCR Recovery',
    category: 'Vision & OCR',
    iconName: 'FileText',
    summary:
      'Decodes messy customer slips & regional shorthand like "aadha kilo", "pav", "दो", "½", or "250gm" with Stage-2 OCR recovery.',
    indianUseCase: 'Convert WhatsApp photos of handwritten grocery lists into GST bills.',
    inputSample: 'Parchi slip: "½ kg Ghee, पांव हल्दी, दो Colgate, 250g Jeera"',
    outputSample: '4 structured lines resolved → Total ₹842 (ready for 80mm print)',
    offlineFallback: 'ML Kit Latin/Devanagari OCR pre-extracts text locally first',
  },
  {
    id: 4,
    title: 'Supplier Purchase & Stock-In Scanner',
    shortTag: 'Wholesaler Bill → Stock',
    category: 'Vision & OCR',
    iconName: 'PackagePlus',
    summary:
      'Photograph distributor or mandi challans to auto-create inventory SKUs, update purchase cost prices, and increment stock counts.',
    indianUseCase: 'Enter a 25-line wholesale Kirana invoice in 15 seconds.',
    inputSample: 'Metro Wholesale Invoice #MW-902 (14 cartons, GST 12%)',
    outputSample: '14 SKUs restocked • Avg landing cost & margin % recalculated',
    offlineFallback: 'Manual quick-grid CSV / local purchase voucher entry',
  },
  {
    id: 5,
    title: 'Expense Receipt Scanner',
    shortTag: 'Rent • Fuel • Petty Cash',
    category: 'Vision & OCR',
    iconName: 'Receipt',
    summary:
      'Auto-extracts vendor, date, GST, and category from electricity bills, diesel slips, transport receipts, and daily shop expenses.',
    indianUseCase: 'Keep accurate net profit by capturing every petty cash slip.',
    inputSample: 'Torrent Power Electricity Bill ₹3,420 • Due 24 Dec',
    outputSample: 'Logged under Utilities → Deducted from monthly net margin',
    offlineFallback: 'Instant category tags (Rent, Staff, Electricity, Stock)',
  },
  {
    id: 6,
    title: 'End-of-Day (EOD) Closing Brief',
    shortTag: 'Cash / UPI / Khata Sync',
    category: 'Insights & Khata',
    iconName: 'Sunset',
    summary:
      'One-tap evening audit reconciling Cash drawer, UPI collections, new Udhar given, expenses paid, and top-selling items.',
    indianUseCase: 'Verify galla (cash box) at 9:30 PM before locking the shutter.',
    inputSample: '47 bills today • ₹18,450 Cash • ₹14,220 UPI • ₹3,100 Udhar',
    outputSample: 'Net Galla: ₹17,250 after ₹1,200 stock payout • +14% vs Tuesday',
    offlineFallback: 'Deterministic Room SQLite EOD aggregation works offline',
  },
  {
    id: 7,
    title: 'Smart Restock & Reorder Forecaster',
    shortTag: '30-Day Velocity',
    category: 'Insights & Khata',
    iconName: 'TrendingUp',
    summary:
      'Analyzes 30-day sales velocity from local SQLite history to predict stock-outs and drafts a clean WhatsApp reorder message for suppliers.',
    indianUseCase: 'Never run out of fast-moving milk, bread, or Dolo strips on weekends.',
    inputSample: 'Amul Butter velocity: 8.4/day • Current stock: 11 pcs',
    outputSample: 'Stockout in 1.3 days → WhatsApp draft: "Bhaiya 2 carton bhej do"',
    offlineFallback: 'Low-stock threshold alerts run continuously offline',
  },
  {
    id: 8,
    title: 'Margin & Combo Deal Advisor',
    shortTag: 'Profit Optimization',
    category: 'Insights & Khata',
    iconName: 'Sparkles',
    summary:
      'Spots thin-margin staples or slow-moving shelves and suggests high-margin Indian festive or daily combos to lift average bill value.',
    indianUseCase: 'Pair zero-margin Atta with high-margin Dry Fruits or Masala packs.',
    inputSample: 'Top low-margin item: Sugar (2.8% margin) • Slow SKU: Garam Masala',
    outputSample: 'Combo idea: "Chai-Nashta Pack" (+₹34 net profit per basket)',
    offlineFallback: 'Built-in per-SKU margin & profit report offline',
  },
  {
    id: 9,
    title: 'Batch HSN/SAC & GST Tax Audit',
    shortTag: 'Indian GST Lookup',
    category: 'Tax & Catalog',
    iconName: 'Scale',
    summary:
      'Audits single items or your entire catalog for missing HSN/SAC codes and suggests accurate Indian GST slabs (0%, 5%, 12%, 18%, 28%).',
    indianUseCase: 'Clean up 120 local SKUs before filing monthly GSTR-1 / GSTR-3B.',
    inputSample: 'Audit 12 items missing HSN: Kaju Katli, Haircut, LED Bulb',
    outputSample: '2106 (5%), 999721 (18%), 8539 (12%) mapped in 1 tap',
    offlineFallback: 'Preloaded 18 shop presets already include verified HSN codes',
  },
  {
    id: 10,
    title: 'AI Bill Translate & Fix',
    shortTag: 'Bilingual Labels',
    category: 'Voice & Text',
    iconName: 'Languages',
    summary:
      'Fixes rushed counter typos/shorthand and generates clean bilingual English + Hindi/Gujarati item labels for customer clarity.',
    indianUseCase: 'Turn "chana dal 500g" into "Chana Dal (चना दाल) • 500g".',
    inputSample: '"amul btr 100g, tata namak 1k, colgt max"',
    outputSample: 'Clean English + Hindi receipts with normalized units',
    offlineFallback: 'Standard catalog names & saved aliases print offline',
  },
  {
    id: 11,
    title: 'AI Khata Reminder Composer',
    shortTag: 'Polite → Firm Tone',
    category: 'Insights & Khata',
    iconName: 'MessageCircle',
    summary:
      'Drafts culturally respectful WhatsApp Udhar reminders in English, Hindi, or Gujarati across Polite, Friendly, or Firm tones with exact bill breakdown.',
    indianUseCase: 'Follow up with regular neighborhood customers without awkwardness.',
    inputSample: 'Rameshbhai Patel • ₹2,480 pending (18 days) • Polite Hindi',
    outputSample: '"Namaste Ramesh ji 🙏 LedgerBill se ₹2,480 bakaya yaad dilana tha..."',
    offlineFallback: '1-tap template WhatsApp Khata reminder works offline',
  },
  {
    id: 12,
    title: 'Ask Ledger AI Chat',
    shortTag: 'Grounded Shop Q&A',
    category: 'Tax & Catalog',
    iconName: 'Bot',
    summary:
      'Conversational assistant grounded strictly in your live Room SQLite bills, customers, expenses, and inventory—never hallucinates numbers.',
    indianUseCase: 'Ask "Is mahine total GST kitna collect hua aur sabse bada udhar kiska hai?"',
    inputSample: '"Which 5 items gave me highest profit this week?"',
    outputSample: '1. Kaju Katli (₹3,120) 2. Cold Brew (₹2,840) 3. Atta (₹1,950)...',
    offlineFallback: 'Full local SQLite Analytics & Reports dashboard offline',
  },
];
