import React from "react";
import { Box, Stack } from "@mui/material";
import Button from "@mui/material/Button";
import TabPanel from "@mui/lab/TabPanel";
import OrderHead from "./OrderHead";
import OrdersEmpty from "./OrdersEmpty";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";

import { useSelector } from "react-redux";
import { createSelector } from "reselect";
import { retrievePausedOrders } from "./selector";
import {
  Messages,
  formatPrice,
  formatQty,
  productName,
  serverApi,
} from "../../../lib/config";
import { Order, OrderItem, OrderUpdateInput } from "../../../lib/types/order";
import { Product } from "../../../lib/types/product";
import { useGlobals } from "../../hooks/useGlobals";
import { OrderStatus } from "../../../lib/enums/order.enum";
import OrderService from "../../services/OrderService";
import {
  sweetConfirm,
  sweetErrorHandling,
  sweetThankYou,
} from "../../../lib/sweetAlert";
import { T } from "../../../lib/types/common";
import { useT } from "../../hooks/useT";

/** REDUX SLICE & SELECTOR **/
const pausedOrdersRetriever = createSelector(
  retrievePausedOrders,
  (pausedOrders) => ({ pausedOrders }),
);
interface PausedOrdersProps {
  setValue: (input: string) => void;
}
export default function PausedOrders(props: PausedOrdersProps) {
  const { setValue } = props;
  const { authMember, setOrderBuilder } = useGlobals();
  const { pausedOrders } = useSelector(pausedOrdersRetriever);
  const t = useT();

  /** HANDLERS **/

  // (CALL)] deleteOrderHandler: Buyurtmani bekor qilish (DELETE) va orderBuilder ni yangilash
  const deleteOrderHandler = async (e: T) => {
    try {
      if (!authMember) throw new Error(Messages.error2);

      const orderId = e.target.value;
      const input: OrderUpdateInput = {
        orderId,
        orderStatus: OrderStatus.DELETE,
      };

      const confirmation = await sweetConfirm(
        t("orders.cancelQ"),
        t("orders.cancelText"),
        t("orders.cancelYes"),
        t("orders.cancelNo"),
      );
      if (confirmation) {
        const order = new OrderService();
        await order.updateOrder(input);
        setOrderBuilder(new Date());
      }
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err).then();
    }
  };
  // (CALL)] processOrderHandler: To'lovni amalga oshirish (PROCESS), tabni o'zgartirish va orderBuilder ni yangilash
  const processOrderHandler = async (e: T) => {
    try {
      if (!authMember) throw new Error(Messages.error2);
      // PAYMENT PROCESS

      const orderId = e.target.value;
      const input: OrderUpdateInput = {
        orderId,
        orderStatus: OrderStatus.PROCESS,
      };
      const paidOrder = pausedOrders.find((ele: Order) => ele._id === orderId);

      const confirmation = await sweetConfirm(
        t("orders.payQ"),
        t("orders.payText"),
        t("orders.payNow"),
      );

      if (confirmation) {
        const order = new OrderService();
        await order.updateOrder(input);
        setValue("2");
        setOrderBuilder(new Date());
        await sweetThankYou(
          paidOrder?.orderTotal ?? 0,
          paidOrder?.orderDelivery ?? 0,
        );
      }
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err).then();
    }
  };
  return (
    <TabPanel value={"1"} sx={{ px: 0, pt: "20px", pb: 0 }}>
      <Stack gap={"16px"}>
        {pausedOrders.map((order: Order) => {
          return (
            <Box key={order._id} className={"order-main-box"}>
              <OrderHead order={order} step={1} />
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
                        {productName(product)}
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
                    {t("orders.products")}{" "}
                    <b>{formatPrice(order.orderTotal - order.orderDelivery)}</b>
                  </span>
                  <span>
                    {t("orders.delivery")} <b>{formatPrice(order.orderDelivery)}</b>
                  </span>
                  <span className="grand">
                    {t("orders.total")} <b>{formatPrice(order.orderTotal)}</b>
                  </span>
                </Box>
                <Box className="order-actions">
                  <Button
                    value={order._id}
                    variant="outlined"
                    color="error"
                    className={"cancel-button"}
                    onClick={deleteOrderHandler}
                  >
                    {t("orders.cancel")}
                  </Button>

                  <Button
                    value={order._id}
                    variant="contained"
                    className={"pay-button"}
                    onClick={processOrderHandler}
                  >
                    {t("orders.payNow")}
                  </Button>
                </Box>
              </Box>
            </Box>
          );
        })}

        {!pausedOrders ||
          (pausedOrders.length == 0 && (
            <OrdersEmpty
              icon={<ReceiptLongOutlinedIcon />}
              title={t("orders.noOrders")}
              text={t("orders.noOrdersText")}
              showShopLink
            />
          ))}
      </Stack>
    </TabPanel>
  );
}
