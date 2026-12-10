import React from "react";
import { Box, Container, Stack } from "@mui/material";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import { Link } from "react-router-dom";

import { useSelector } from "react-redux";
import { createSelector } from "reselect";
import { retrievePopularProducts } from "./selector";
import { Product } from "../../../lib/types/product";
import { formatPrice, serverApi, productName } from "../../../lib/config";
import { useT } from "../../hooks/useT";
//**REDUX SLICE & SELECTOR **/

const popularProductsRetrieve = createSelector(
  retrievePopularProducts,
  (popularProducts) => ({
    popularProducts,
  }),
);

export default function PopularProducts() {
  const { popularProducts } = useSelector(popularProductsRetrieve);
  const t = useT();
  return (
    <div className="popular-products-frame">
      <Container>
        <Stack className="popular-section">
          <Box className="section_head">
            <div>
              <h2 className="section_title">{t("popular.title")}</h2>
              <p>{t("popular.text")}</p>
            </div>
            <Link className="section_link" to="/products">
              {t("popular.seeAll")}
            </Link>
          </Box>

          <Stack className="cards-frame">
            {popularProducts.length !== 0 ? (
              popularProducts.map((ele: Product) => {
                const imagePath = `${serverApi}/${ele.productImages[0]}`;
                return (
                  <Link
                    key={ele._id}
                    to={`/products/${ele._id}`}
                    className="product-card"
                  >
                    <div className="product-img">
                      <img src={imagePath} alt="" />
                    </div>
                    <div className="product-body">
                      <span className="product-title">{productName(ele)}</span>
                      <div className="product-meta">
                        <span className="product-price">
                          {formatPrice(ele.productPrice)}
                        </span>
                        <span className="product-views">
                          <VisibilityOutlinedIcon />
                          {ele.productViews}
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })
            ) : (
              <Box className="no-data">{t("popular.empty")}</Box>
            )}
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
