export interface PosCatalogItem {
  id: string;
  name: string;
  unit: string;
  price: number;
  gstRate: number;
  hsn: string;
}

export const HERO_POS_CATALOG: PosCatalogItem[] = [
  { id: 'atta', name: 'Aashirvaad Atta', unit: '5kg', price: 245, gstRate: 0, hsn: '1101' },
  { id: 'oil', name: 'Fortune Sunlite Oil', unit: '1L', price: 148, gstRate: 5, hsn: '1512' },
  { id: 'butter', name: 'Amul Butter', unit: '500g', price: 285, gstRate: 12, hsn: '0405' },
  { id: 'surf', name: 'Surf Excel Quick', unit: '1kg', price: 195, gstRate: 18, hsn: '3402' },
  { id: 'tea', name: 'Tata Tea Gold', unit: '500g', price: 265, gstRate: 5, hsn: '0902' },
  { id: 'salt', name: 'Tata Salt Pack', unit: '1kg', price: 28, gstRate: 0, hsn: '2501' },
];

export const INITIAL_HERO_CART: Record<string, number> = {
  oil: 2,
  butter: 1,
  surf: 1,
};
