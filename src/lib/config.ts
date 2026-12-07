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
  ECO_FRIENDLY: "Eco-friendly",
  RECYCLED: "Recycled",
  SMALL_FURNITURE: "Small furniture",
  UPCYCLED: "Upcycled",
};
export const ConditionLabel: Record<string, string> = {
  NEW: "New",
  LIKE_NEW: "Like new",
  USED: "Used",
};
