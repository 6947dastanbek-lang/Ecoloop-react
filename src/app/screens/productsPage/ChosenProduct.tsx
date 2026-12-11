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
import { ProductCategory } from "../../../lib/enums/product.enum";
import { Link, Redirect, useParams } from "react-router-dom";
import { useEffect } from "react";
import ProductService from "../../services/ProductService";
import MemberService from "../../services/MemberService";
import { Member } from "../../../lib/types/member";
import {
  CategoryLabel,
  ConditionLabel,
  formatPrice,
  formatQty,
  packageText,
  productDesc,
  productName,
  serverApi,
  sizeLabel,
  unitRules,
} from "../../../lib/config";
import { CartItem } from "../../../lib/types/search";
import LoopMark from "../../components/loop";
import { useT } from "../../hooks/useT";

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
  const t = useT();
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
  // ECOLOOP: texnika do'konda sotilmaydi — hamkorlik sahifasiga o'tkazamiz
  if (
    chosenProduct._id === productId &&
    chosenProduct.productCategory === ProductCategory.FARM_TECH
  )
    return <Redirect to="/partnership" />;
  const packages = chosenProduct.productPackages ?? [];
  const chosenPackage = packages[packageIndex];
  const unitPrice = chosenPackage
    ? chosenPackage.price
    : chosenProduct.productPrice;
  const quantityLabel = chosenPackage
    ? t("chosen.setsTitle")
    : t("chosen.quantity");
  return (
    <div className={"chosen-product"}>
      <Container className={"product-container"}>
        <Link to="/products" className="back-link">
          {t("chosen.back")}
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
                    aria-label={t("chosen.photo", { n: index + 1 })}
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
              <h1 className={"product-name"}>{productName(chosenProduct)}</h1>
              <div className={"product-price"}>
                {formatPrice(unitPrice)}
                <span className="price-unit">
                  {chosenPackage
                    ? t("chosen.perSet", {
                        size: sizeLabel(chosenPackage.size).toLowerCase(),
                      })
                    : ` / ${unit.label}`}
                </span>
              </div>
              <p className={"product-desc"}>
                {productDesc(chosenProduct) || t("chosen.noDesc")}
              </p>
              <dl className="product-facts">
                <div>
                  <dt>{t("chosen.inStock")}</dt>
                  <dd>
                    {chosenPackage
                      ? t("chosen.sets", { n: chosenProduct.productLeftCount })
                      : formatQty(
                          chosenProduct.productLeftCount,
                          chosenProduct.productUnit,
                        )}
                  </dd>
                </div>
                <div>
                  <dt>{t("chosen.views")}</dt>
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
                  {t("chosen.mission")}
                </span>
              </p>
              {/* ECOLOOP: to'plam o'lchami (texnika) */}
              {packages.length > 0 && (
                <fieldset className="package-picker">
                  <legend>{t("chosen.chooseSize")}</legend>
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
                      <span className="package-size">{sizeLabel(pkg.size)}</span>
                      <span className="package-label">
                        {packageText(pkg).split(" · ")[1]}
                      </span>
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
                    aria-label={t("basket.decrease")}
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
                    {chosenPackage ? t("chosen.setsWord") : unit.label}
                  </span>
                  <button
                    type="button"
                    aria-label={t("basket.increase")}
                    disabled={quantity >= maxQuantity}
                    onClick={() => changeQuantity(quantity + unit.step)}
                  >
                    +
                  </button>
                </div>
                <span className="qty-hint">
                  {chosenPackage
                    ? t("chosen.fromOneSet")
                    : t("chosen.minimum", {
                        qty: formatQty(unit.min, chosenProduct.productUnit),
                      })}
                </span>
              </div>

              <div className="order-total">
                <span>
                  {chosenPackage
                    ? t("chosen.setLine", {
                        n: quantity,
                        size: sizeLabel(chosenPackage.size).toLowerCase(),
                        label: packageText(chosenPackage).split(" · ")[1],
                      })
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
                      name: productName(chosenProduct),
                      price: unitPrice,
                      image: chosenProduct.productImages[0],
                      unit: chosenProduct.productUnit,
                      min: unit.min,
                      option: chosenPackage
                        ? packageText(chosenPackage)
                        : undefined,
                    });

                    e.stopPropagation();
                  }}
                  variant="contained"
                  size="large"
                  fullWidth
                >
                  {t("chosen.add")}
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
