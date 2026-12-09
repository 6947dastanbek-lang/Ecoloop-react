export const serverApi: string = `${process.env.REACT_APP_API_URL}`;
export const Messages = {
  error1: "Something went wrong!",
  error2: "Please login first!",
  error3: "Please fill in all fields.",
  error4: "Message is empty!",
  error5: "Only images with jpeg, jpg, png format allowed!",
  error6: "You are logged in as the store. Only customers can place orders.",
};

// ECOLOOP: narxlar Koreya voni (KRW) da ko'rsatiladi
export const formatPrice = (price: number): string =>
  `₩${Math.round(price).toLocaleString("ko-KR")}`;

// ECOLOOP: enum qiymatlarini UI uchun o'qiladigan nomga aylantirish
export const CategoryLabel: Record<string, string> = {
  DAIRY: "Milk & dairy",
  FEED: "Silage & feed",
  FERTILIZER: "Organic fertilizer",
  FARM_TECH: "Farm tech",
};
export const ConditionLabel: Record<string, string> = {
  NEW: "New",
  LIKE_NEW: "Like new",
  USED: "Used",
};

// ECOLOOP: birliklar — litr va kg kamida 10 tadan, 10 qadam bilan; to'plam 1 tadan
export const UnitLabel: Record<string, string> = {
  LITER: "L",
  KG: "kg",
  SET: "pc",
};

// minQty — mahsulotning o'z minimal miqdori (masalan silos 500 kg); qadam katta miqdorlarda 100
export const unitRules = (unit?: string, minQty?: number) => {
  if (unit === "LITER" || unit === "KG") {
    const min = minQty ?? 10;
    return { min, step: min >= 100 ? 100 : 10, label: UnitLabel[unit] };
  }
  return { min: minQty ?? 1, step: 1, label: unit === "SET" ? "pc" : "" };
};

export const formatQty = (quantity: number, unit?: string): string => {
  const { label } = unitRules(unit);
  return label
    ? `${quantity.toLocaleString("ko-KR")} ${label}`
    : String(quantity);
};

// ECOLOOP: eng kam buyurtma summasi (yetkazish bepul)
export const MIN_ORDER_TOTAL = 100000;
