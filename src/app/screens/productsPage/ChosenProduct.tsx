import React, { useState } from "react";
import { Container, Stack, Box } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import StorefrontOutlinedIcon from "@mui/icons-material/StorefrontOutlined";
import Button from "@mui/material/Button";
import "swiper/css";
import "swiper/css/navigation";
import SwiperClass, { Navigation } from "swiper";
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
  formatQty,
  serverApi,
  unitRules,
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
  // ECOLOOP: pastdagi kichik rasmlar (thumbnail) bosilganda katta slayder o'sha rasmga o'tadi
  const [mainSwiper, setMainSwiper] = useState<SwiperClass | null>(null);
  const [activeImage, setActiveImage] = useState<number>(0);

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

  // ECOLOOP: miqdor va to'plam tanlash
  const [quantity, setQuantity] = useState<number>(1);
  const [quantityText, setQuantityText] = useState<string>("1");
  const [packageIndex, setPackageIndex] = useState<number>(0);
  const unit = unitRules(
    chosenProduct?.productUnit,
    chosenProduct?.productMinQty,
  );
  const maxQuantity = Math.max(chosenProduct?.productLeftCount ?? 0, unit.min);

  useEffect(() => {
    setQuantity(unit.min);
    setQuantityText(String(unit.min));
    setPackageIndex(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chosenProduct?._id]);

  const changeQuantity = (value: number) => {
    const next = Math.min(Math.max(value, unit.min), maxQuantity);
    setQuantity(next);
    setQuantityText(String(next));
  };

  if (!chosenProduct) return null;
  const packages = chosenProduct.productPackages ?? [];
  const chosenPackage = packages[packageIndex];
  const unitPrice = chosenPackage
    ? chosenPackage.price
    : chosenProduct.productPrice;
  const quantityLabel = chosenPackage ? "Sets" : "Quantity";
  return (
    <div className={"chosen-product"}>
      <Container className={"product-container"}>
        <Link to="/products" className="back-link">
          ← All products
        </Link>
        <Stack className="product-layout">
          <Stack className={"chosen-product-slider"}>
            <Swiper
              key={chosenProduct._id}
              spaceBetween={10}
              navigation={chosenProduct.productImages.length > 1}
              onSwiper={(swiper) => {
                setMainSwiper(swiper);
                setActiveImage(0);
              }}
              onSlideChange={(swiper) => setActiveImage(swiper.activeIndex)}
              modules={[Navigation]}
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
              <div className="thumbs-area">
                {chosenProduct.productImages.map((ele: string, index: number) => (
                  <button
                    key={index}
                    type="button"
                    className={`thumb-btn${index === activeImage ? " active" : ""}`}
                    aria-label={`Show photo ${index + 1}`}
                    aria-current={index === activeImage}
                    onClick={() => mainSwiper?.slideTo(index)}
                  >
                    <img
                      className="thumb-image"
                      src={`${serverApi}/${ele}`}
                      alt=""
                    />
                  </button>
                ))}
              </div>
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
                {formatPrice(unitPrice)}
                <span className="price-unit">
                  {chosenPackage
                    ? ` / ${chosenPackage.size.toLowerCase()} set`
                    : ` / ${unit.label}`}
                </span>
              </div>
              <p className={"product-desc"}>
                {chosenProduct?.productDesc
                  ? chosenProduct?.productDesc
                  : "No Description"}
              </p>
              <dl className="product-facts">
                <div>
                  <dt>In stock</dt>
                  <dd>
                    {chosenPackage
                      ? `${chosenProduct.productLeftCount} sets`
                      : formatQty(
                          chosenProduct.productLeftCount,
                          chosenProduct.productUnit,
                        )}
                  </dd>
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
                  30% of what you pay goes to tree planting, farm days for kids
                  and our donation fund.
                </span>
              </p>
              {/* ECOLOOP: to'plam o'lchami (texnika) */}
              {packages.length > 0 && (
                <fieldset className="package-picker">
                  <legend>Choose a size</legend>
                  {packages.map((pkg, index) => (
                    <label
                      key={pkg.size}
                      className={index === packageIndex ? "selected" : ""}
                    >
                      <input
                        type="radio"
                        name="package"
                        checked={index === packageIndex}
                        onChange={() => setPackageIndex(index)}
                      />
                      <span className="package-size">{pkg.size}</span>
                      <span className="package-label">{pkg.label}</span>
                      <span className="package-price">
                        {formatPrice(pkg.price)}
                      </span>
                    </label>
                  ))}
                </fieldset>
              )}

              {/* ECOLOOP: miqdor — litr/kg kamida 10, 10 qadam bilan */}
              <div className="qty-picker">
                <span className="qty-title">{quantityLabel}</span>
                <div className="qty-stepper">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    disabled={quantity <= unit.min}
                    onClick={() => changeQuantity(quantity - unit.step)}
                  >
                    −
                  </button>
                  <input
                    type="number"
                    inputMode="numeric"
                    aria-label={quantityLabel}
                    min={unit.min}
                    max={maxQuantity}
                    step={unit.step}
                    value={quantityText}
                    onChange={(e) => setQuantityText(e.target.value)}
                    onBlur={() =>
                      changeQuantity(Math.round(Number(quantityText) || 0))
                    }
                    onKeyDown={(e) => {
                      if (e.key === "Enter")
                        changeQuantity(Math.round(Number(quantityText) || 0));
                    }}
                  />
                  <span className="qty-unit">
                    {chosenPackage ? "sets" : unit.label}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    disabled={quantity >= maxQuantity}
                    onClick={() => changeQuantity(quantity + unit.step)}
                  >
                    +
                  </button>
                </div>
                <span className="qty-hint">
                  {chosenPackage
                    ? "From 1 set"
                    : `Minimum ${formatQty(unit.min, chosenProduct.productUnit)}`}
                </span>
              </div>

              <div className="order-total">
                <span>
                  {chosenPackage
                    ? `${quantity} ${chosenPackage.size.toLowerCase()} ${quantity === 1 ? "set" : "sets"} (${chosenPackage.label} each)`
                    : formatQty(quantity, chosenProduct.productUnit)}{" "}
                  × {formatPrice(unitPrice)}
                </span>
                <strong>{formatPrice(quantity * unitPrice)}</strong>
              </div>

              <div className={"button-box"}>
                <Button
                  onClick={(e) => {
                    onAdd({
                      _id: chosenProduct._id,
                      quantity: quantity,
                      name: chosenProduct.productName,
                      price: unitPrice,
                      image: chosenProduct.productImages[0],
                      unit: chosenProduct.productUnit,
                      min: unit.min,
                      option: chosenPackage
                        ? `${chosenPackage.size} · ${chosenPackage.label}`
                        : undefined,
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
