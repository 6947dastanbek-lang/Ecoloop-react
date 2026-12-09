import React from "react";
import { Box, Stack } from "@mui/material";
import Button from "@mui/material/Button";
import TabPanel from "@mui/lab/TabPanel";
import OrderHead from "./OrderHead";
import OrdersEmpty from "./OrdersEmpty";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import moment from "moment";

import { useSelector } from "react-redux";
import { createSelector } from "reselect";
import { retrieveProcessOrders } from "./selector";
import { formatPrice, formatQty, Messages, serverApi } from "../../../lib/config";
import { Order, OrderItem, OrderUpdateInput } from "../../../lib/types/order";
import { Product } from "../../../lib/types/product";
import { useGlobals } from "../../hooks/useGlobals";
import { OrderStatus } from "../../../lib/enums/order.enum";
import OrderService from "../../services/OrderService";
import { sweetConfirm, sweetErrorHandling } from "../../../lib/sweetAlert";
import { T } from "../../../lib/types/common";

/** REDUX SLICE & SELECTOR **/
const processOrdersRetriever = createSelector(
  retrieveProcessOrders,
  (processOrders) => ({ processOrders }),
);
interface ProcessOrdersProps {
  setValue: (input: string) => void;
}
export default function ProcessOrders(props: ProcessOrdersProps) {
  const { setValue } = props;
  const { authMember, setOrderBuilder } = useGlobals();
  const { processOrders } = useSelector(processOrdersRetriever);

  /** HANDLERS **/
  // (CALL)] finishOrderHandler: Buyurtmani qabul qilib yakunlash (FINISH), tabni o'zgartirish va orderBuilder ni yangilash
  const finishOrderHandler = async (e: T) => {
    try {
      if (!authMember) throw new Error(Messages.error2);

      const orderId = e.target.value;
      const input: OrderUpdateInput = {
        orderId: orderId,
        orderStatus: OrderStatus.FINISH,
      };

      const confirmation = await sweetConfirm(
        "Did your order arrive?",
        "We will move it to finished orders.",
        "Yes, it arrived",
        "Not yet",
      );

      if (confirmation) {
        const order = new OrderService();
        await order.updateOrder(input);
        setValue("3");
        setOrderBuilder(new Date());
      }
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err).then();
    }
  };
  return (
    <TabPanel value={"2"} sx={{ px: 0, pt: "20px", pb: 0 }}>
      <Stack gap={"16px"}>
        {processOrders.map((order: Order) => {
          return (
            <Box key={order._id} className={"order-main-box"}>
              <OrderHead order={order} step={2} />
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
                  <span className={"data-compl"}>
                    Paid {moment(order.updatedAt).format("YY-MM-DD HH:mm")}
                  </span>
                  <Button
                    value={order._id}
                    variant="contained"
                    color="secondary"
                    className={"verify-button"}
                    onClick={finishOrderHandler}
                  >
                    I received it
                  </Button>
                </Box>
              </Box>
            </Box>
          );
        })}

        {!processOrders ||
          (processOrders.length == 0 && (
            <OrdersEmpty
              icon={<LocalShippingOutlinedIcon />}
              title="Nothing on the way"
              text="Paid orders show here until you confirm they arrived."
            />
          ))}
      </Stack>
    </TabPanel>
  );
}
