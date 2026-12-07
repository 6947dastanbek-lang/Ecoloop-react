import React, { useState } from "react";
import { Container, Stack, Box } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import StorefrontOutlinedIcon from "@mui/icons-material/StorefrontOutlined";
import Button from "@mui/material/Button";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import SwiperClass, { FreeMode, Navigation, Thumbs } from "swiper";
import { useDispatch, useSelector } from "react-redux";
import { Dispatch } from "@reduxjs/toolkit";
import { setStore, setChosenProduct } from "./slice";
import { createSelector } from "reselect";
import { retrieveChosenProduct, retrieveStore } from "./selector";
import { Product } from "../../../lib/types/product";
import { Link, useParams } from "react-router-dom";
import { useEffect } from "react";
import ProductService from "../../services/ProductService";
import MemberService from "../../services/MemberService";
import { Member } from "../../../lib/types/member";
import {
  CategoryLabel,
  ConditionLabel,
  formatPrice,
  serverApi,
} from "../../../lib/config";
import { CartItem } from "../../../lib/types/search";
import LoopMark from "../../components/loop";

/** REDUX SLICE & SELECTOR */
const actionDispatch = (dispatch: Dispatch) => ({
  setStore: (data: Member) => dispatch(setStore(data)),
  setChosenProduct: (data: Product) => dispatch(setChosenProduct(data)),
});

const chosenProductRetriever = createSelector(
  retrieveChosenProduct,
  (chosenProduct) => ({
    chosenProduct,
  }),
);

const storeRetriever = createSelector(retrieveStore, (store) => ({
  store,
}));
interface ChosenProductProps {
  onAdd: (item: CartItem) => void;
}
export default function ChosenProduct(props: ChosenProductProps) {
  const { onAdd } = props;
  const { productId } = useParams<{ productId: string }>();
  const { setStore, setChosenProduct } = actionDispatch(useDispatch());
  const { chosenProduct } = useSelector(chosenProductRetriever);
  const { store } = useSelector(storeRetriever);
  // ECOLOOP: pastdagi kichik rasmlar (thumbnail) katta slayderni boshqaradi
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperClass | null>(null);

  useEffect(() => {
    const product = new ProductService();
    product
      .getProduct(productId)
      .then((data) => setChosenProduct(data))
      .catch((err) => console.log(err));

    const member = new MemberService();
    member
      .getStore()
      .then((data) => setStore(data))
      .catch((err) => console.log(err));
  }, []);

  if (!chosenProduct) return null;
  return (
    <div className={"chosen-product"}>
      <Container className={"product-container"}>
        <Link to="/products" className="back-link">
          ← All products
        </Link>
        <Stack className="product-layout">
          <Stack className={"chosen-product-slider"}>
            <Swiper
              spaceBetween={10}
              navigation={chosenProduct.productImages.length > 1}
              thumbs={{
                swiper:
                  thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null,
              }}
              modules={[FreeMode, Navigation, Thumbs]}
              className="swiper-area"
            >
              {chosenProduct?.productImages.map((ele: string, index: number) => {
                const imagePath = `${serverApi}/${ele}`;
                return (
                  <SwiperSlide key={index}>
                    <img className="slider-image" src={imagePath} alt="" />
                  </SwiperSlide>
                );
              })}
            </Swiper>
            {chosenProduct.productImages.length > 1 && (
              <Swiper
                onSwiper={setThumbsSwiper}
                spaceBetween={10}
                slidesPerView={4}
                freeMode={true}
                watchSlidesProgress={true}
                modules={[FreeMode, Navigation, Thumbs]}
                className="thumbs-area"
              >
                {chosenProduct.productImages.map((ele: string, index: number) => (
                  <SwiperSlide key={index}>
                    <img
                      className="thumb-image"
                      src={`${serverApi}/${ele}`}
                      alt={`${chosenProduct.productName} ${index + 1}`}
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
            )}
          </Stack>
          <Stack className={"chosen-product-info"}>
            <Box className={"info-box"}>
              <Box className="tag-row">
                <span className={`chip chip_${chosenProduct.productCategory}`}>
                  {CategoryLabel[chosenProduct.productCategory]}
                </span>
                <span className="condition-pill">
                  {ConditionLabel[chosenProduct.productCondition]}
                </span>
              </Box>
              <h1 className={"product-name"}>{chosenProduct?.productName}</h1>
              <div className={"product-price"}>
                {formatPrice(chosenProduct?.productPrice)}
              </div>
              <p className={"product-desc"}>
                {chosenProduct?.productDesc
                  ? chosenProduct?.productDesc
                  : "No Description"}
              </p>
              <dl className="product-facts">
                <div>
                  <dt>In stock</dt>
                  <dd>{chosenProduct.productLeftCount}</dd>
                </div>
                <div>
                  <dt>Views</dt>
                  <dd className="product-view">
                    <VisibilityOutlinedIcon fontSize="small" />
                    {chosenProduct?.productViews}
                  </dd>
                </div>
              </dl>
              {/* ECOLOOP: mahsulot foydasi qayerga ketishi */}
              <p className="mission-note">
                <LoopMark size={24} strokeWidth={16} stroke="currentColor" />
                <span>
                  ECOLOOP profit from this product pays for eco events, global
                  eco partners and charity.
                </span>
              </p>
              <div className={"button-box"}>
                <Button
                  onClick={(e) => {
                    onAdd({
                      _id: chosenProduct._id,
                      quantity: 1,
                      name: chosenProduct.productName,
                      price: chosenProduct.productPrice,
                      image: chosenProduct.productImages[0],
                    });

                    e.stopPropagation();
                  }}
                  variant="contained"
                  size="large"
                  fullWidth
                >
                  Add to basket
                </Button>
              </div>
              <div className="store-box">
                <StorefrontOutlinedIcon />
                <div>
                  <span className={"store-name"}>{store?.memberNick}</span>
                  <span className={"store-phone"}>{store?.memberPhone}</span>
                </div>
              </div>
            </Box>
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
