import React, { useEffect } from "react";
import Statistics from "./Statistics";
import PopularProducts from "./PopularProducts";
import NewProducts from "./NewProducts";
import Advertisement from "./Advertisement";
import Impact from "./Impact";
import ActiveUsers from "./ActiveUsers";
import Events from "./Events";
import Partners from "./Partners";
import PartnershipBand from "./PartnershipBand";
import StoreMap from "./StoreMap";
import { useDispatch } from "react-redux";
import { Dispatch } from "@reduxjs/toolkit";
import { setNewProducts, setPopularProducts, setTopUsers } from "./slice";
import { Product } from "../../../lib/types/product";
import ProductService from "../../services/ProductService";
import { ProductCategory } from "../../../lib/enums/product.enum";
import MemberService from "../../services/MemberService";
import { Member } from "../../../lib/types/member";
import "../../../css/home.css";
//**REDUX SLICE & SELECTOR **/
const actionDispatch = (dispatch: Dispatch) => ({
  setPopularProducts: (data: Product[]) => dispatch(setPopularProducts(data)), //setPopularProducts kamandasini dispatch qilip, backenddan kelgan data ni redux store ga joylashtirish uchun ishlatdik.
  setNewProducts: (data: Product[]) => dispatch(setNewProducts(data)), //setNewProducts kamandasini dispatch qilip, backenddan kelgan data ni redux store ga joylashtirish uchun ishlatdik.
  setTopUsers: (data: Member[]) => dispatch(setTopUsers(data)), //setTopUsers kamandasini dispatch qilip, backenddan kelgan data ni redux store ga joylashtirish uchun ishlatdik.
});

export default function HomePage() {
  // selector => component selectordan qaytarilgan popularProducts ni destructure qildik

  const { setPopularProducts, setNewProducts, setTopUsers } =
    actionDispatch(useDispatch());

  useEffect(() => {
    // Backend server data fetch => Data
    const product = new ProductService(); //ProductService classidan yangi instance object yaratdik. Bu bizga backend server bilan ishlash imkonini beradi.

    product
      .getProducts({
        page: 1,
        limit: 4,
        order: "productViews",
        productCategory: ProductCategory.DAIRY,
      })
      .then((data) => setPopularProducts(data))
      .catch((err) => console.log(err));
    product
      .getProducts({
        page: 1,
        limit: 4,
        order: "createdAt",
        productCategory: ProductCategory.DAIRY,
      })
      .then((data) => setNewProducts(data))
      .catch((err) => console.log(err));

    const member = new MemberService();
    member
      .getTopUsers()
      .then((data) => setTopUsers(data)) //setTopUsers kamandasini dispatch qilip, backenddan kelgan data ni redux store ga joylashtirish uchun ishlatdik.
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className={"homepage"}>
      <Statistics />
      <PopularProducts />
      <NewProducts />
      <PartnershipBand />
      <Advertisement />
      <Impact />
      <ActiveUsers />
      <Events />
      <Partners />
      <StoreMap />
    </div>
  );
}
