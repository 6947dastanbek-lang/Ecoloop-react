// [KETMA-KETLIK-COMMENT: 1.1-BOSQICH (DEFINE)] Savatchadagi mahsulot modeli (CartItem interfeysi)
export interface CartItem {
  _id: string;
  quantity: number;
  name: string;
  price: number;
  image: string;
  unit?: string; // ECOLOOP: LITER | KG | SET
  min?: number; // ECOLOOP: mahsulotning minimal miqdori
  option?: string; // ECOLOOP: tanlangan to'plam, masalan "Medium · 5 towers"
}
