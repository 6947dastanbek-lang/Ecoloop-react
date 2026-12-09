import React from "react";
import { Box, Stack } from "@mui/material";
import TabPanel from "@mui/lab/TabPanel";
import OrderHead from "./OrderHead";
import OrdersEmpty from "./OrdersEmpty";
import TaskAltOutlinedIcon from "@mui/icons-material/TaskAltOutlined";

import { useSelector } from "react-redux";
import { createSelector } from "reselect";
import { retrieveFinishedOrders } from "./selector";
import { formatPrice, formatQty, serverApi } from "../../../lib/config";
import { Order, OrderItem } from "../../../lib/types/order";
import { Product } from "../../../lib/types/product";

/** REDUX SLICE & SELECTOR **/
const finishedOrdersRetriever = createSelector(
  retrieveFinishedOrders,
  (finishedOrders) => ({ finishedOrders }),
);
export default function FinishedOrders() {
  const { finishedOrders } = useSelector(finishedOrdersRetriever);

  return (
    <TabPanel value={"3"} sx={{ px: 0, pt: "20px", pb: 0 }}>
      <Stack gap={"16px"}>
        {finishedOrders.map((order: Order) => {
          return (
            <Box key={order._id} className={"order-main-box"}>
              <OrderHead order={order} step={3} />
              <Box className={"order-box-scroll"}>
                {order?.orderItems?.map((item: OrderItem) => {
                  const product: Product = order.productData.filter(
                    (ele: Product) => item.productId === ele._id,
                  )[0];
                  const imagePath = `${serverApi}/${product.productImages[0]}`;
                  return (
                    <Box key={item._id} className={"orders-name-price"}>
                      <img
                        src={imagePath}
                        className={"order-product-img"}
                        alt=""
                      />
                      <p className={"title-product"}>
                        {product.productName}
                        {item.itemOption && (
                          <span className="order-option">{item.itemOption}</span>
                        )}
                      </p>
                      <Box className={"price-box"}>
                        <span className="unit">
                          {formatQty(item.itemQuantity, product.productUnit)} ×{" "}
                          {formatPrice(item.itemPrice)}
                        </span>
                        <span className="line-total">
                          {formatPrice(item.itemQuantity * item.itemPrice)}
                        </span>
                      </Box>
                    </Box>
                  );
                })}
              </Box>

              <Box className={"total-price-box"}>
                <Box className={"box-total"}>
                  <span>
                    Products{" "}
                    <b>{formatPrice(order.orderTotal - order.orderDelivery)}</b>
                  </span>
                  <span>
                    Delivery <b>{formatPrice(order.orderDelivery)}</b>
                  </span>
                  <span className="grand">
                    Total <b>{formatPrice(order.orderTotal)}</b>
                  </span>
                </Box>
                <Box className="order-actions">
                  <span className="order-eco-note">
                    Thanks — this order helped fund eco projects
                  </span>
                </Box>
              </Box>
            </Box>
          );
        })}

        {!finishedOrders ||
          (finishedOrders.length == 0 && (
            <OrdersEmpty
              icon={<TaskAltOutlinedIcon />}
              title="No delivered orders yet"
              text="Every delivered order helps fund eco projects. They will be listed here."
            />
          ))}
      </Stack>
    </TabPanel>
  );
}
