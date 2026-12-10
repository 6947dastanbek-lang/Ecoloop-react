import React from "react";
import { Box, Container, Stack } from "@mui/material";
import { Link } from "react-router-dom";

import { useSelector } from "react-redux";
import { createSelector } from "reselect";
import { retrieveNewProducts } from "./selector";
import { Product } from "../../../lib/types/product";
import {
  ConditionLabel,
  formatPrice,
  productDesc,
  productName,
  serverApi,
} from "../../../lib/config";
import { useT } from "../../hooks/useT";
//**REDUX SLICE & SELECTOR **/

const newProductsRetrieve = createSelector(
  // bu selectorni ishlatib, redux store dagi newProducts ni select qilip oldik. Bu bizga component ichida redux store dagi data ni ishlatish imkonini beradi.
  retrieveNewProducts,
  (newProducts) => ({
    newProducts,
  }),
);
export default function NewProducts() {
  const { newProducts } = useSelector(newProductsRetrieve);
  const t = useT();
  return (
    <div className={"new-products-frame"}>
      <Container>
        <Stack className={"main"}>
          <Box className="section_head">
            <div>
              <h2 className="section_title">{t("new.title")}</h2>
              <p>{t("new.text")}</p>
            </div>
          </Box>

          <Stack className={"new-list"}>
            {newProducts.length !== 0 ? (
              newProducts.map((product: Product) => {
                const imagePath = `${serverApi}/${product.productImages[0]}`;
                return (
                  <Link
                    key={product._id}
                    to={`/products/${product._id}`}
                    className={"new-row"}
                  >
                    <img src={imagePath} alt="" />
                    <div className="new-text">
                      <span className="title">{productName(product)}</span>
                      <span className="desc">{productDesc(product)}</span>
                    </div>
                    <span className="new-condition">
                      {ConditionLabel[product.productCondition]}
                    </span>
                    <span className="price">
                      {formatPrice(product.productPrice)}
                    </span>
                  </Link>
                );
              })
            ) : (
              <Box className={"no-data"}>{t("new.empty")}</Box>
            )}
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
