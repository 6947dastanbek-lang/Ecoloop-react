import React from "react";
import { Box, Button, Stack } from "@mui/material";
import IconButton from "@mui/material/IconButton";
import Badge from "@mui/material/Badge";
import Menu from "@mui/material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import { useHistory } from "react-router-dom";
import { CartItem } from "../../../lib/types/search";
import {
  formatPrice,
  formatQty,
  MIN_ORDER_TOTAL,
  serverApi,
  unitRules,
} from "../../../lib/config";
import { useGlobals } from "../../hooks/useGlobals";
import OrderService from "../../services/OrderService";
import { sweetErrorHandling } from "../../../lib/sweetAlert";
import { MemberType } from "../../../lib/enums/member.enum";
import { useT } from "../../hooks/useT";
interface BasketProps {
  cartItems: CartItem[];
  onAdd: (item: CartItem) => void;
  onRemove: (item: CartItem) => void;
  onDelete: (item: CartItem) => void;
  onDeleteAll: () => void;
  setLoginOpen: (isOpen: boolean) => void;
}
export default function Basket(props: BasketProps) {
  const { cartItems, onAdd, onRemove, onDelete, onDeleteAll, setLoginOpen } =
    props;
  const { authMember, setOrderBuilder } = useGlobals();
  const t = useT();
  // ECOLOOP: store (admin) akkaunti profilini o'zgartira oladi, lekin buyurtma bera olmaydi
  const isStore = authMember?.memberType === MemberType.STORE;
  const history = useHistory();

  const itemsPrice: number = cartItems.reduce(
    (a: number, c: CartItem) => a + c.quantity * c.price,
    0,
  );

  // ECOLOOP: ulgurji savdo — eng kam buyurtma ₩100,000, yetkazish bepul
  const shippingCost: number = 0;
  const belowMinimum = itemsPrice < MIN_ORDER_TOTAL;

  const totalPrice = itemsPrice + shippingCost;

  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  /** HANDLERS **/
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(e.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  // (CALL)] proceedOrderHandler: order.createOrder() chaqirish, savatchani tozalash va orderBuilder ni yangilash
  const proceedOrderHandler = async () => {
    try {
      handleClose();
      // ECOLOOP: login qilinmagan bo'lsa alert o'rniga login oynasini ochamiz
      if (!authMember) {
        setLoginOpen(true);
        return;
      }

      const order = new OrderService();
      await order.createOrder(cartItems);

      onDeleteAll();
      setOrderBuilder(new Date());
      history.push("/orders");
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err).then();
    }
  };
  return (
    <Box className={"hover-line"}>
      <IconButton
        aria-label="cart"
        id="basic-button"
        className="basket-button"
        aria-controls={open ? "basic-menu" : undefined}
        aria-haspopup="true"
        aria-expanded={open ? "true" : undefined}
        onClick={handleClick}
      >
        <Badge badgeContent={cartItems.length} color="secondary">
          <ShoppingBagOutlinedIcon />
        </Badge>
      </IconButton>
      <Menu
        anchorEl={anchorEl}
        id="account-menu"
        open={open}
        onClose={handleClose}
        slotProps={{ paper: { elevation: 0, className: "basket-paper" } }}
        transformOrigin={{ horizontal: "right", vertical: "top" }}
        anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
      >
        <Stack className={"basket-frame"}>
          <Box className={"all-check-box"}>
            {cartItems.length === 0 ? (
              <div className="basket-empty">
                <strong>{t("basket.empty")}</strong>
                <span>{t("basket.emptyHint")}</span>
              </div>
            ) : (
              <Stack
                flexDirection={"row"}
                justifyContent={"space-between"}
                alignItems={"center"}
                width={"100%"}
              >
                <strong>{t("basket.title")}</strong>
                <button className="clear-all" onClick={() => onDeleteAll()}>
                  {t("basket.removeAll")}
                </button>
              </Stack>
            )}
          </Box>
          <Box className={"orders-main-wrapper"}>
            <Box className={"orders-wrapper"}>
              {cartItems.map((item: CartItem) => {
                const imagePath = `${serverApi}/${item.image}`;
                return (
                  <Box
                    className={"basket-info-box"}
                    key={`${item._id}-${item.option ?? ""}`}
                  >
                    <img src={imagePath} className={"product-img"} alt="" />
                    <div className="basket-item-text">
                      <span className={"product-name"}>{item.name}</span>
                      {item.option && (
                        <span className="basket-option">{item.option}</span>
                      )}
                      <p className={"product-price"}>
                        {formatQty(item.quantity, item.unit)} ×{" "}
                        {formatPrice(item.price)} ={" "}
                        <strong>{formatPrice(item.quantity * item.price)}</strong>
                      </p>
                    </div>
                    <div className="col-2">
                      <button
                        onClick={() => onRemove(item)}
                        className="remove"
                        aria-label={t("basket.decrease")}
                      >
                        −
                      </button>
                      <span className="qty">
                        {formatQty(item.quantity, item.unit)}
                      </span>
                      <button
                        onClick={() =>
                          onAdd({
                            ...item,
                            quantity: unitRules(item.unit, item.min).step,
                          })
                        }
                        className="add"
                        aria-label={t("basket.increase")}
                      >
                        +
                      </button>
                    </div>
                    <button
                      className={"cancel-btn"}
                      onClick={() => onDelete(item)}
                      aria-label={t("basket.remove")}
                    >
                      <CloseIcon fontSize="small" />
                    </button>
                  </Box>
                );
              })}
            </Box>
          </Box>
          {cartItems.length !== 0 ? (
            <Box className={"basket-order"}>
              <div className="basket-sum">
                <span>{t("basket.items")}</span>
                <span>{formatPrice(itemsPrice)}</span>
              </div>
              <div className="basket-sum">
                <span>{t("basket.delivery")}</span>
                <span>
                  {shippingCost === 0
                    ? t("basket.free")
                    : formatPrice(shippingCost)}
                </span>
              </div>
              {belowMinimum && (
                <p className="free-hint">
                  {t("basket.minHint", {
                    min: formatPrice(MIN_ORDER_TOTAL),
                    more: formatPrice(MIN_ORDER_TOTAL - itemsPrice),
                  })}
                </p>
              )}
              <div className="basket-sum basket-total">
                <span>{t("basket.total")}</span>
                <span>{formatPrice(totalPrice)}</span>
              </div>
              {isStore ? (
                <p className="basket-store-note">
                  {t("basket.storeNote")}
                </p>
              ) : (
                <>
                  <p className="basket-mission">
                    {t("basket.mission", {
                      amount: formatPrice(Math.round(itemsPrice * 0.3)),
                    })}
                  </p>
                  <Button
                    onClick={proceedOrderHandler}
                    disabled={belowMinimum}
                    variant={"contained"}
                    fullWidth
                    className="order-btn"
                  >
                    {t("basket.placeOrder")}
                  </Button>
                </>
              )}
            </Box>
          ) : (
            ""
          )}
        </Stack>
      </Menu>
    </Box>
  );
}
