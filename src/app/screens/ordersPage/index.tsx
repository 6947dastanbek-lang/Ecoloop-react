import React, { useState, SyntheticEvent, useEffect } from "react";
import { Container, Stack, Box, TextField } from "@mui/material";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import TabContext from "@mui/lab/TabContext";
import LoopMark from "../../components/loop";
import PausedOrders from "./PausedOrders";
import ProcessOrders from "./ProcessOrders";
import FinishedOrders from "./FinishedOrders";
import { setFinishedOrders, setPausedOrders, setProcessOrders } from "./slice";
import { Order, OrderInquiry } from "../../../lib/types/order";
import { useDispatch } from "react-redux";
import { Dispatch } from "redux";
import OrderService from "../../services/OrderService";
import { OrderStatus } from "../../../lib/enums/order.enum";
import { useGlobals } from "../../hooks/useGlobals";
import "../../../css/order.css";
import { useHistory } from "react-router-dom";
import { serverApi } from "../../../lib/config";
import { MemberType } from "../../../lib/enums/member.enum";
import { useT } from "../../hooks/useT";

// ECOLOOP: karta raqamini 4 tadan guruhlash, muddatni MM/YY ko'rinishiga keltirish
const formatCardNumber = (raw: string) =>
  raw
    .replace(/\D/g, "")
    .slice(0, 16)
    .replace(/(.{4})(?=.)/g, "$1 ");
const formatExpiry = (raw: string) => {
  const digits = raw.replace(/\D/g, "").slice(0, 4);
  return digits.length > 2
    ? `${digits.slice(0, 2)}/${digits.slice(2)}`
    : digits;
};

/** REDUX SLICE & SELECTOR **/
const actionDispatch = (dispatch: Dispatch) => ({
  setPausedOrders: (data: Order[]) => dispatch(setPausedOrders(data)),
  setProcessOrders: (data: Order[]) => dispatch(setProcessOrders(data)),
  setFinishedOrders: (data: Order[]) => dispatch(setFinishedOrders(data)),
});

export default function OrdersPage() {
  const { setPausedOrders, setProcessOrders, setFinishedOrders } =
    actionDispatch(useDispatch());
  const { orderBuilder, authMember } = useGlobals();
  const t = useT();
  const history = useHistory();

  const [value, setValue] = useState("1");
  const [cardNumber, setCardNumber] = useState<string>("");
  const [cardExpiry, setCardExpiry] = useState<string>("");
  const [cardName, setCardName] = useState<string>("");
  const [orderInquiry, setOrderInquiry] = useState<OrderInquiry>({
    page: 1,
    limit: 5,
    orderStatus: OrderStatus.PAUSE,
  });

  // (CALL)] useEffect: getMyOrders orqali buyurtmalarni yuklash va orderBuilder o'zgarganda avto-yangilash
  useEffect(() => {
    const order = new OrderService();

    order
      .getMyOrders({ ...orderInquiry, orderStatus: OrderStatus.PAUSE })
      .then((data) => setPausedOrders(data))
      .catch((err) => console.log(err));
    order
      .getMyOrders({ ...orderInquiry, orderStatus: OrderStatus.PROCESS })
      .then((data) => setProcessOrders(data))
      .catch((err) => console.log(err));
    order
      .getMyOrders({ ...orderInquiry, orderStatus: OrderStatus.FINISH })
      .then((data) => setFinishedOrders(data))
      .catch((err) => console.log(err));
  }, [orderInquiry, orderBuilder]);

  /** HANDLERS **/
  const handleChange = (e: SyntheticEvent, newValue: string) => {
    setValue(newValue);
  };
  if (!authMember) history.push("/");
  return (
    <div className={"order-page"}>
      <Container className="order-container">
        <Stack className={"order-left"}>
          <h1 className="page-title">{t("orders.title")}</h1>
          <TabContext value={value}>
            <Box className={"order-nav-frame"}>
              <Tabs
                value={value}
                onChange={handleChange}
                aria-label={t("orders.status")}
                className={"table_list"}
              >
                <Tab label={t("orders.tab.unpaid")} value={"1"} />
                <Tab label={t("orders.tab.way")} value={"2"} />
                <Tab label={t("orders.tab.delivered")} value={"3"} />
              </Tabs>
            </Box>
            <Stack className={"order-main-content"}>
              <PausedOrders setValue={setValue} />
              <ProcessOrders setValue={setValue} />
              <FinishedOrders />
            </Stack>
          </TabContext>
        </Stack>

        <Stack className={"order-right"}>
          <Box className={"order-info-box"}>
            <Box className={"member-box"}>
              <img
                src={
                  authMember?.memberImage
                    ? `${serverApi}/${authMember.memberImage}`
                    : "/icons/default-user.svg"
                }
                className={"order-user-avatar"}
                alt=""
              />
              <div>
                <span className={"order-user-name"}>
                  {authMember?.memberNick}
                </span>
                <span className={"order-user-prof"}>
                  {authMember?.memberType === MemberType.STORE
                    ? t("orders.store")
                    : t("orders.member")}
                </span>
              </div>
            </Box>
            <dl className={"member-facts"}>
              <div>
                <dt>{t("orders.points")}</dt>
                <dd className={"points"}>{authMember?.memberPoints ?? 0}</dd>
              </div>
              <div>
                <dt>{t("orders.deliveryTo")}</dt>
                <dd>
                  {authMember?.memberAddress
                    ? authMember.memberAddress
                    : t("orders.addAddress")}
                </dd>
              </div>
            </dl>
          </Box>

          <Box className={"order-payment-box"}>
            <h3>{t("orders.card")}</h3>
            {/* ECOLOOP: kiritilgan ma'lumot kartada darhol ko'rinadi */}
            <div className={"card-preview"} aria-hidden="true">
              <div className={"card-top"}>
                <span className={"card-chip"} />
                <LoopMark size={44} strokeWidth={14} stroke={"#7fc48f"} />
              </div>
              <div className={"card-number"}>
                {cardNumber || "•••• •••• •••• ••••"}
              </div>
              <div className={"card-bottom"}>
                <span>{cardName || authMember?.memberNick || t("orders.yourName")}</span>
                <span>{cardExpiry || "MM/YY"}</span>
              </div>
            </div>
            <Stack spacing={1.5}>
              <TextField
                placeholder={t("orders.cardNumber")}
                variant="outlined"
                size="small"
                fullWidth
                value={cardNumber}
                onChange={(e) =>
                  setCardNumber(formatCardNumber(e.target.value))
                }
                inputProps={{
                  maxLength: 19,
                  inputMode: "numeric",
                  "aria-label": t("orders.cardNumber"),
                }}
              />
              <Stack direction="row" spacing={1.5}>
                <TextField
                  placeholder="MM/YY"
                  variant="outlined"
                  size="small"
                  fullWidth
                  value={cardExpiry}
                  onChange={(e) => setCardExpiry(formatExpiry(e.target.value))}
                  inputProps={{
                    maxLength: 5,
                    inputMode: "numeric",
                    "aria-label": t("orders.expiry"),
                  }}
                />
                <TextField
                  placeholder="CVC"
                  variant="outlined"
                  size="small"
                  fullWidth
                  inputProps={{
                    maxLength: 3,
                    inputMode: "numeric",
                    "aria-label": "CVC",
                  }}
                />
              </Stack>
              <TextField
                placeholder={t("orders.nameOnCard")}
                variant="outlined"
                size="small"
                fullWidth
                value={cardName}
                onChange={(e) => setCardName(e.target.value)}
                inputProps={{ "aria-label": t("orders.nameOnCard") }}
              />
            </Stack>
            <Box className={"user-media-box"}>
              <span>{t("orders.accept")}</span>
              <img src="/icons/visa-card.svg" alt="Visa" />
              <img src="/icons/master-card.svg" alt="Mastercard" />
              <img src="/icons/paypal-card.svg" alt="PayPal" />
            </Box>
          </Box>
        </Stack>
      </Container>
    </div>
  );
}
