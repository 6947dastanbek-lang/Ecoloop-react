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
  serverApi,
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
// ECOLOOP: Burak dagi "Family Brands" o'rniga hamkor ustaxonalar
const makers = [
  {
    name: "Seongsu Upcycle Lab",
    note: "Bags and planters from old tires and banners",
    category: ProductCategory.UPCYCLED,
  },
  {
    name: "Mangwon Refill Station",
    note: "Soap, shampoo bars and kitchen refills",
    category: ProductCategory.ECO_FRIENDLY,
  },
  {
    name: "Euljiro Wood Shop",
    note: "Stools and shelves from pallets, crates and cable drums",
    category: ProductCategory.SMALL_FURNITURE,
  },
  {
    name: "Incheon Bottle Works",
    note: "Glassware and fabric from collected bottles",
    category: ProductCategory.RECYCLED,
  },
];
const categories = [
  ProductCategory.ECO_FRIENDLY,
  ProductCategory.RECYCLED,
  ProductCategory.SMALL_FURNITURE,
  ProductCategory.UPCYCLED,
];
export default function Products(props: ProductsProps) {
  const { onAdd } = props;
  const { setProducts } = actionDispatch(useDispatch());
  const { products } = useSelector(productsRetriever);
  const [productSearch, setProductSearch] = useState<ProductInquiry>({
    page: 1,
    limit: 9,
    order: "createdAt",
    productCategory: ProductCategory.ECO_FRIENDLY,
    search: "",
  });
  const [searchText, setSearchText] = useState<string>(""); // input qiymatini saqlash
  const history = useHistory(); //router orqali boshqa sahifaga otish
  /** BACKEND DATA FETCH */
  useEffect(() => {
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
              <h1>Shop the loop</h1>
              <p>Everything here is new, reused or remade with less waste.</p>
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
                                quantity: 1,
                                name: product.productName,
                                price: product.productPrice,
                                image: product.productImages[0],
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
                          <div className="product-meta">
                            <span className="product-price">
                              {formatPrice(product.productPrice)}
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
              <h2 className="section_title">Who makes it</h2>
              <p>Small workshops and collectors around Seoul and Incheon.</p>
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
