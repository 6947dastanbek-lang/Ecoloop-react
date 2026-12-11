import React, { useState, useEffect } from "react";
import {
  Box,
  Button,
  Container,
  Stack,
  Pagination,
  PaginationItem,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import { useDispatch, useSelector } from "react-redux";
import { Dispatch } from "@reduxjs/toolkit";
import { createSelector } from "reselect";
import { setProducts } from "./slice";
import { retrieveProducts } from "./selector";
import { Product, ProductInquiry } from "../../../lib/types/product";
import { ProductCategory } from "../../../lib/enums/product.enum";
import ProductService from "../../services/ProductService";
import {
  CategoryLabel,
  ConditionLabel,
  formatPrice,
  formatQty,
  packageText,
  productName,
  serverApi,
  sizeLabel,
  unitRules,
} from "../../../lib/config";
import { useHistory } from "react-router-dom";
import { CartItem } from "../../../lib/types/search";
import { useT } from "../../hooks/useT";
/** REDUX SLICE & SELECTOR */
const actionDispatch = (dispatch: Dispatch) => ({
  setProducts: (data: Product[]) => dispatch(setProducts(data)),
});
const productsRetriever = createSelector(retrieveProducts, (products) => ({
  products,
}));
interface ProductsProps {
  onAdd: (item: CartItem) => void;
}
// ECOLOOP: Burak dagi "Family Brands" o'rniga EcoLoop ning ishlab chiqarish bo'limlari
const makers = [
  { key: "dairy", category: ProductCategory.DAIRY },
  { key: "fields", category: ProductCategory.FEED },
  { key: "grain", category: ProductCategory.GRAIN },
  { key: "compost", category: ProductCategory.FERTILIZER },
  { key: "lab", category: ProductCategory.FARM_TECH },
] as const;
const categories = [
  ProductCategory.DAIRY,
  ProductCategory.FEED,
  ProductCategory.GRAIN,
  ProductCategory.FERTILIZER,
  ProductCategory.FARM_TECH,
];
export default function Products(props: ProductsProps) {
  const { onAdd } = props;
  const { setProducts } = actionDispatch(useDispatch());
  const t = useT();
  const { products } = useSelector(productsRetriever);
  // ECOLOOP: tanlangan kategoriya/sort/sahifa mahsulotdan qaytganda saqlanib qoladi
  const [productSearch, setProductSearch] = useState<ProductInquiry>(() => {
    const saved = sessionStorage.getItem("productSearch");
    return {
      page: 1,
      limit: 9,
      order: "createdAt",
      productCategory: ProductCategory.DAIRY,
      ...(saved ? JSON.parse(saved) : {}),
      search: "",
    };
  });
  const [searchText, setSearchText] = useState<string>(""); // input qiymatini saqlash
  const history = useHistory(); //router orqali boshqa sahifaga otish
  /** BACKEND DATA FETCH */
  useEffect(() => {
    const { page, order, productCategory } = productSearch;
    sessionStorage.setItem(
      "productSearch",
      JSON.stringify({ page, order, productCategory }),
    );
    const product = new ProductService();
    product
      .getProducts(productSearch)
      .then((data) => {
        console.log("data passed here:", data);
        setProducts(data);
      })
      .catch((err) => console.log(err));
  }, [productSearch]);

  /** SEARCH TEXT */
  useEffect(() => {
    if (searchText === "") {
      productSearch.search = "";
      setProductSearch({ ...productSearch });
    }
  }, [searchText]);
  /** HANDLERS */
  const searchOrderHandler = (order: string) => {
    productSearch.page = 1;
    productSearch.order = order;

    setProductSearch({ ...productSearch });
  };

  const searchCategoryHandler = (category: ProductCategory) => {
    productSearch.page = 1;
    productSearch.productCategory = category;

    setProductSearch({ ...productSearch });
  };

  const searchProductHandler = () => {
    productSearch.page = 1;
    productSearch.search = searchText;

    setProductSearch({ ...productSearch });
  };

  const paginationHandler = (e: React.ChangeEvent<any>, value: number) => {
    productSearch.page = value;
    setProductSearch({ ...productSearch });
  };
  const chooseProductHandler = (id: string) => {
    history.push(`/products/${id}`);
  };
  return (
    <div className="products-page">
      <div className="products">
        <Container>
          {/* STORE HEADER & SEARCH */}
          <Stack className="avatar-big-box">
            <Box className="top-text">
              <h1>{t("products.title")}</h1>
              <p>{t("products.subtitle")}</p>
            </Box>
            <Stack className="single-search-big-box">
              <SearchIcon className="search-icon" />
              <input
                type="search"
                className="single-search-input"
                name="singleResearch"
                placeholder={t("products.search")}
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    searchProductHandler();
                  }
                }}
              />
              <Button
                className="single-button-search"
                variant="contained"
                onClick={searchProductHandler}
              >
                {t("products.searchBtn")}
              </Button>
            </Stack>
          </Stack>

          {/* ECOLOOP: kategoriyalar chapda ustun, o'ngda sort + mahsulotlar */}
          <Box className="shop-body">
            {/* CATEGORY SIDEBAR */}
            <aside className="shop-sidebar">
              <span className="sidebar-title">{t("products.categories")}</span>
              <Stack className="category-navigation" role="tablist">
                {categories.map((category) => (
                  <button
                    key={category}
                    role="tab"
                    aria-selected={productSearch.productCategory === category}
                    className={`category-tab tab_${category} ${
                      productSearch.productCategory === category ? "active" : ""
                    }`}
                    onClick={() => searchCategoryHandler(category)}
                  >
                    {CategoryLabel[category]}
                  </button>
                ))}
              </Stack>
            </aside>

            <Box className="shop-main">
              {/* SORT SECTION */}
              <Stack className="dishes-filter-section">
                <Stack className="dishes-filter-box">
                  <span className="sort-label">{t("products.sortBy")}</span>
                  {[
                    { key: "createdAt", label: t("products.sort.new") },
                    { key: "productPrice", label: t("products.sort.price") },
                    { key: "productViews", label: t("products.sort.views") },
                  ].map((ele) => (
                    <button
                      key={ele.key}
                      className={`order ${
                        productSearch.order === ele.key ? "active" : ""
                      }`}
                      onClick={() => searchOrderHandler(ele.key)}
                    >
                      {ele.label}
                    </button>
                  ))}
                </Stack>
              </Stack>

              {/* PRODUCT CARDS */}
              <Stack className="product-wrapper">
                {products.length !== 0 ? (
                  products.map((product: Product) => {
                    const imagePath = `${serverApi}/${product.productImages[0]}`;
                    // ECOLOOP: to'plamli texnika — eng kichik to'plam; litr/kg — 1 birlik narxi
                    const firstPackage = product.productPackages?.[0];
                    const unit = unitRules(
                      product.productUnit,
                      product.productMinQty,
                    );
                    return (
                      <Stack
                        key={product._id}
                        className={"product-card"}
                        onClick={() => chooseProductHandler(product._id)}
                      >
                        <div className={"product-img"}>
                          <img src={imagePath} alt="" />
                          <div className={"condition-tag"}>
                            {ConditionLabel[product.productCondition]}
                          </div>
                          <button
                            className={"shop-btn"}
                            aria-label={t("products.addAria", {
                              name: productName(product),
                            })}
                            onClick={(e) => {
                              onAdd({
                                _id: product._id,
                                quantity: unit.min,
                                name: productName(product),
                                price: firstPackage
                                  ? firstPackage.price
                                  : product.productPrice,
                                image: product.productImages[0],
                                unit: product.productUnit,
                                min: unit.min,
                                option: firstPackage
                                  ? packageText(firstPackage)
                                  : undefined,
                              });

                              e.stopPropagation();
                            }}
                          >
                            <AddShoppingCartIcon fontSize="small" />
                          </button>
                        </div>
                        <Box className="product-body">
                          <span className="product-title">
                            {productName(product)}
                          </span>
                          <span className="product-min">
                            {firstPackage
                              ? t("products.sizes", {
                                  count: product.productPackages?.length ?? 0,
                                  sizes: (product.productPackages ?? [])
                                    .map((pkg) => sizeLabel(pkg.size))
                                    .join(", "),
                                })
                              : t("products.minOrder", {
                                  qty: formatQty(unit.min, product.productUnit),
                                })}
                          </span>
                          <div className="product-meta">
                            <span className="product-price">
                              {firstPackage && (
                                <span className="price-from">
                                  {t("products.from")}
                                </span>
                              )}
                              {formatPrice(
                                firstPackage
                                  ? firstPackage.price
                                  : product.productPrice,
                              )}
                              {!firstPackage && unit.label && (
                                <span className="price-unit">
                                  {" "}
                                  / {unit.label}
                                </span>
                              )}
                            </span>
                            <span className="product-views">
                              <VisibilityOutlinedIcon />
                              {product.productViews}
                            </span>
                          </div>
                        </Box>
                      </Stack>
                    );
                  })
                ) : (
                  // ECOLOOP: bo'sh holat — markazda, ikonka bilan
                  <Box className="empty-state">
                    <span className="empty-state-icon">
                      <Inventory2OutlinedIcon />
                    </span>
                    <strong>{t("products.emptyTitle")}</strong>
                    <span>
                      {productSearch.search
                        ? t("products.emptySearch", { q: productSearch.search })
                        : t("products.emptyHint")}
                    </span>
                  </Box>
                )}
              </Stack>
              {/* PAGINATION */}
              <Stack className="pagination-section">
                <Pagination
                  // ECOLOOP: limitdan kam mahsulot kelsa keyingi sahifa yo'q — bo'sh sahifa ko'rsatilmaydi
                  count={
                    products.length === productSearch.limit
                      ? productSearch.page + 1
                      : productSearch.page
                  }
                  page={productSearch.page}
                  renderItem={(item) => (
                    <PaginationItem
                      components={{
                        previous: ArrowBackIcon,
                        next: ArrowForwardIcon,
                      }}
                      {...item}
                      color="primary"
                    />
                  )}
                  onChange={paginationHandler}
                />
              </Stack>
            </Box>
          </Box>
        </Container>
      </div>
      {/* MAKERS SECTION */}
      <div className="brands-logo">
        <Container>
          <Box className="section_head">
            <div>
              <h2 className="section_title">{t("makers.title")}</h2>
              <p>{t("makers.subtitle")}</p>
            </div>
          </Box>
          <Box className="brands-wrapper">
            {makers.map((maker) => (
              <Box className="brand-card" key={maker.key}>
                <span className={`chip chip_${maker.category}`}>
                  {CategoryLabel[maker.category]}
                </span>
                <strong>{t(`makers.${maker.key}.name`)}</strong>
                <p>{t(`makers.${maker.key}.note`)}</p>
              </Box>
            ))}
          </Box>
        </Container>
      </div>
      {/* ADDRESS SECTION */}
      <div className="address">
        <Container>
          <Stack className="address-area">
            <Box className="section_head">
              <div>
                <h2 className="section_title">{t("visit.title")}</h2>
                <p>{t("visit.text")}</p>
              </div>
            </Box>
            <iframe
              title="EcoLoop store map"
              src="https://maps.google.com/maps?q=Seongsu%20Station%2C%20Seoul%2C%20South%20Korea&output=embed"
              width="100%"
              height="420"
              style={{ border: 0, borderRadius: "14px" }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </Stack>
        </Container>
      </div>
    </div>
  );
}
