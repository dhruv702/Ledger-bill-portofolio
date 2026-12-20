import type { DbInvoiceLine, DbProduct } from '../db/types';

const WORD_NUMBERS: Record<string, number> = {
  ek: 1,
  one: 1,
  do: 2,
  be: 2,
  two: 2,
  teen: 3,
  tran: 3,
  three: 3,
  char: 4,
  four: 4,
  panch: 5,
  five: 5,
  chha: 6,
  six: 6,
  aadha: 0.5,
  half: 0.5,
  pav: 0.25,
};

/**
 * Offline smart Hinglish/Gujarati/English parser that matches phrases like
 * "2 atta, ek butter, 3 salt" against the local IndexedDB product catalog.
 */
export function parseFastBillOffline(
  input: string,
  catalog: DbProduct[]
): DbInvoiceLine[] {
  const chunks = input
    .split(/[,;\n]+|\baur\b|\band\b/i)
    .map((s) => s.trim())
    .filter(Boolean);

  const lines: DbInvoiceLine[] = [];

  for (const chunk of chunks) {
    const tokens = chunk.toLowerCase().split(/\s+/);
    let qty = 1;
    const searchTokens: string[] = [];

    for (const tok of tokens) {
      if (/^\d+(\.\d+)?$/.test(tok)) {
        qty = parseFloat(tok);
      } else if (WORD_NUMBERS[tok] !== undefined) {
        qty = WORD_NUMBERS[tok];
      } else if (!['kg', 'gm', 'ltr', 'pcs', 'pkt', 'kilo', 'pack'].includes(tok)) {
        searchTokens.push(tok);
      }
    }

    if (searchTokens.length === 0) continue;

    // Score catalog items by token overlap
    let bestProduct: DbProduct | null = null;
    let bestScore = 0;

    for (const prod of catalog) {
      const hay = prod.name.toLowerCase();
      let score = 0;
      for (const st of searchTokens) {
        if (hay.includes(st)) score += st.length;
      }
      if (score > bestScore) {
        bestScore = score;
        bestProduct = prod;
      }
    }

    if (bestProduct && bestScore >= 2) {
      lines.push({
        productId: bestProduct.id,
        name: bestProduct.name,
        hsn: bestProduct.hsn,
        unit: bestProduct.unit,
        qty,
        rate: bestProduct.price,
        gstRate: bestProduct.gstRate,
        amount: Number((bestProduct.price * qty).toFixed(2)),
      });
    } else {
      const label = searchTokens
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ');
      lines.push({
        name: label,
        hsn: '9999',
        unit: 'pcs',
        qty,
        rate: 50,
        gstRate: 5,
        amount: Number((50 * qty).toFixed(2)),
      });
    }
  }

  return lines;
}
