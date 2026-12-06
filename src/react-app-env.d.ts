/// <reference types="react-scripts" />

// Oddiy CSS importlari (import "../css/app.css", "swiper/css") uchun tip e'lon qilish.
// Yangi TypeScript (VS Code ichidagi) side-effect importlarni ham tekshiradi.
declare module "*.css";
declare module "swiper/css";
declare module "swiper/css/*";
