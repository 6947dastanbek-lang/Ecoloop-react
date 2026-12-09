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
  serverApi,
  unitRules,
} from "../../../lib/config";
import { useHistory } from "react-router-dom";
import { CartItem } from "../../../lib/types/search";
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
  {
    name: "Eco Agro Farm · Dairy",
    note: "240 Holstein cows, milked twice a day and cooled within an hour",
    category: ProductCategory.DAIRY,
  },
  {
    name: "Eco Agro Farm · Fields",
    note: "Corn silage and alfalfa from 180 hectares of our own fields",
    category: ProductCategory.FEED,
  },
  {
    name: "Eco Agro Farm · Compost yard",
    note: "Worm compost and pellets made from the farm's own manure",
    category: ProductCategory.FERTILIZER,
  },
  {
    name: "Eco Tech · Seoul lab",
    note: "Towers, drones, milking systems and irrigation, installed by our engineers",
    category: ProductCategory.FARM_TECH,
  },
];
const categories = [
  ProductCategory.DAIRY,
  ProductCategory.FEED,
  ProductCategory.FERTILIZER,
  ProductCategory.FARM_TECH,
];
export default function Products(props: ProductsProps) {
  const { onAdd } = props;
  const { setProducts } = actionDispatch(useDispatch());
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
              <h1>Wholesale catalogue</h1>
              <p>
                Bulk dairy, feed and fertilizer from Eco Agro Farm, and farm
                technology from Eco Tech.
              </p>
            </Box>
            <Stack className="single-search-big-box">
              <SearchIcon className="search-icon" />
              <input
                type="search"
                className="single-search-input"
                name="singleResearch"
                placeholder="Search products"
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
                Search
              </Button>
            </Stack>
          </Stack>

          {/* ECOLOOP: kategoriyalar chapda ustun, o'ngda sort + mahsulotlar */}
          <Box className="shop-body">
            {/* CATEGORY SIDEBAR */}
            <aside className="shop-sidebar">
              <span className="sidebar-title">Categories</span>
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
                  <span className="sort-label">Sort by</span>
                  {[
                    { key: "createdAt", label: "Newest" },
                    { key: "productPrice", label: "Price" },
                    { key: "productViews", label: "Views" },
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
                            aria-label={`Add ${product.productName} to basket`}
                            onClick={(e) => {
                              onAdd({
                                _id: product._id,
                                quantity: unit.min,
                                name: product.productName,
                                price: firstPackage
                                  ? firstPackage.price
                                  : product.productPrice,
                                image: product.productImages[0],
                                unit: product.productUnit,
                                min: unit.min,
                                option: firstPackage
                                  ? `${firstPackage.size} · ${firstPackage.label}`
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
                            {product.productName}
                          </span>
                          <span className="product-min">
                            {firstPackage
                              ? `${product.productPackages?.length} sizes: ${product.productPackages
                                  ?.map((pkg) => pkg.size)
                                  .join(", ")}`
                              : `Min order ${formatQty(unit.min, product.productUnit)}`}
                          </span>
                          <div className="product-meta">
                            <span className="product-price">
                              {firstPackage && (
                                <span className="price-from">from </span>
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
                    <strong>No products here yet</strong>
                    <span>
                      {productSearch.search
                        ? `Nothing matches "${productSearch.search}". Try another word or category.`
                        : "Try another category, or come back soon for new arrivals."}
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
              <h2 className="section_title">Who produces it</h2>
              <p>Two EcoLoop companies: a farm in Icheon and a tech lab in Seoul.</p>
            </div>
          </Box>
          <Box className="brands-wrapper">
            {makers.map((maker) => (
              <Box className="brand-card" key={maker.name}>
                <span className={`chip chip_${maker.category}`}>
                  {CategoryLabel[maker.category]}
                </span>
                <strong>{maker.name}</strong>
                <p>{maker.note}</p>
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
                <h2 className="section_title">Visit the store</h2>
                <p>
                  Seongsu-dong, Seongdong-gu, Seoul · open daily 10:00–20:00
                </p>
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
