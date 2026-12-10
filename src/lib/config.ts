import { getLang, tr, TKey } from "./i18n";
import { Product, ProductPackage } from "./types/product";

export const serverApi: string = `${process.env.REACT_APP_API_URL}`;

// ECOLOOP: kalit bo'yicha joriy tildagi matnni qaytaradigan obyekt (Messages.error1, CategoryLabel.DAIRY ...)
const translated = (prefix: string): Record<string, string> =>
  new Proxy({} as Record<string, string>, {
    get: (_target, key) => tr(`${prefix}${String(key)}` as TKey),
  });

export const Messages = translated("msg.");

// ECOLOOP: narxlar Koreya voni (KRW) da ko'rsatiladi
export const formatPrice = (price: number): string =>
  `₩${Math.round(price).toLocaleString("ko-KR")}`;

// ECOLOOP: enum qiymatlarini UI uchun o'qiladigan nomga aylantirish
export const CategoryLabel = translated("category.");
export const ConditionLabel = translated("condition.");

// ECOLOOP: birliklar — litr va kg kamida 10 tadan, 10 qadam bilan; to'plam 1 tadan
export const UnitLabel = translated("unit.");

// minQty — mahsulotning o'z minimal miqdori (masalan silos 500 kg); qadam katta miqdorlarda 100
export const unitRules = (unit?: string, minQty?: number) => {
  if (unit === "LITER" || unit === "KG") {
    const min = minQty ?? 10;
    return { min, step: min >= 100 ? 100 : 10, label: UnitLabel[unit] };
  }
  return { min: minQty ?? 1, step: 1, label: unit === "SET" ? UnitLabel.SET : "" };
};

export const formatQty = (quantity: number, unit?: string): string => {
  const { label } = unitRules(unit);
  return label
    ? `${quantity.toLocaleString("ko-KR")} ${label}`
    : String(quantity);
};

// ECOLOOP: to'plam o'lchami (Small / Medium / Large) joriy tilda
export const sizeLabel = (size: string): string =>
  tr(`size.${size}` as TKey) || size;

// ECOLOOP: eng kam buyurtma summasi (yetkazish bepul)
export const MIN_ORDER_TOTAL = 100000;

// ECOLOOP: mahsulot nomi, tavsifi va to'plam yozuvi joriy tilda
export const productName = (product: Product): string =>
  getLang() === "ko" && product.productNameKo
    ? product.productNameKo
    : product.productName;
export const productDesc = (product: Product): string =>
  (getLang() === "ko" && product.productDescKo) || product.productDesc || "";
export const packageText = (pkg: ProductPackage): string =>
  `${sizeLabel(pkg.size)} · ${
    getLang() === "ko" && pkg.labelKo ? pkg.labelKo : pkg.label
  }`;
