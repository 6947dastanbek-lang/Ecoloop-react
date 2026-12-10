import {
  ProductCategory,
  ProductCondition,
  ProductStatus,
  ProductUnit,
} from "../enums/product.enum";

export interface ProductPackage {
  size: string;
  label: string;
  price: number;
  labelKo?: string; // ECOLOOP: koreyscha tavsif
}

export interface Product {
  _id: string;
  productStatus: ProductStatus;
  productCategory: ProductCategory;
  productCondition: ProductCondition;
  productName: string;
  productPrice: number;
  productLeftCount: number;
  productUnit?: ProductUnit;
  productMinQty?: number;
  productPackages?: ProductPackage[];
  productDesc?: string;
  // ECOLOOP: koreyscha nom va tavsif
  productNameKo?: string;
  productDescKo?: string;
  productImages: string[];
  productViews: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface ProductInquiry {
  order: string;
  page: number;
  limit: number;
  productCategory?: ProductCategory;
  search?: string;
}
