import {
  Box,
  Button,
  Container,
  ListItemIcon,
  Menu,
  MenuItem,
  Stack,
} from "@mui/material";
import { NavLink } from "react-router-dom";
import Basket from "./Basket";
import React from "react";
import { CartItem } from "../../../lib/types/search";
import { useGlobals } from "../../hooks/useGlobals";
import { serverApi } from "../../../lib/config";
import { Logout } from "@mui/icons-material";
import LoopMark from "../loop";
import LangSwitch from "./LangSwitch";
import { useT } from "../../hooks/useT";
interface HomeNavbarProps {
  cartItems: CartItem[];
  onAdd: (item: CartItem) => void;
  onRemove: (item: CartItem) => void;
  onDelete: (item: CartItem) => void;
  onDeleteAll: () => void;
  setSignupOpen: (isOpen: boolean) => void;
  setLoginOpen: (isOpen: boolean) => void;
  handleLogoutClick: (e: React.MouseEvent<HTMLElement>) => void;
  anchorEl: HTMLElement | null;
  handleCloseLogout: () => void;
  handleLogoutRequest: () => void;
}
export default function HomeNavbar(props: HomeNavbarProps) {
  const {
    cartItems,
    onAdd,
    onRemove,
    onDelete,
    onDeleteAll,
    setSignupOpen,
    setLoginOpen,
    handleLogoutClick,
    anchorEl,
    handleCloseLogout,
    handleLogoutRequest,
  } = props;
  const { authMember } = useGlobals();
  const t = useT();
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  return (
    <div className="home-navbar">
      {/* ECOLOOP: ferma animatsiyasi (orqa fon) */}
      <video
        className="hero-video"
        src="/video/farm.mp4"
        poster="/video/farm.jpg"
        autoPlay={!reducedMotion}
        muted
        loop
        playsInline
        aria-hidden="true"
      />
      <Container className="navbar-container">
        <Stack className="menu">
          <Box>
            <NavLink to="/" className="brand">
              <LoopMark size={34} strokeWidth={16} />
              ecoloop
            </NavLink>
          </Box>
          <Stack className="links">
            <Box className={"hover-line"}>
              <NavLink to="/" exact activeClassName={"underline"}>
                {t("nav.home")}
              </NavLink>
            </Box>
            <Box className={"hover-line"}>
              <NavLink to="/products" activeClassName={"underline"}>
                {t("nav.products")}
              </NavLink>
            </Box>
            <Box className={"hover-line"}>
              <NavLink to="/partnership" activeClassName={"underline"}>
                {t("nav.partnership")}
              </NavLink>
            </Box>
            {authMember ? (
              <Box className={"hover-line"}>
                <NavLink to="/orders" activeClassName={"underline"}>
                  {t("nav.orders")}
                </NavLink>
              </Box>
            ) : null}
            {authMember ? (
              <Box className={"hover-line"}>
                <NavLink to="/member-page" activeClassName={"underline"}>
                  {t("nav.myPage")}
                </NavLink>
              </Box>
            ) : null}
            <Box className={"hover-line"}>
              <NavLink to="/help" activeClassName={"underline"}>
                {t("nav.help")}
              </NavLink>
            </Box>
            <LangSwitch />
            <Basket
              cartItems={cartItems}
              onAdd={onAdd}
              onRemove={onRemove}
              onDelete={onDelete}
              onDeleteAll={onDeleteAll}
              setLoginOpen={setLoginOpen}
            />
            {!authMember ? (
              <Box>
                <Button
                  variant="contained"
                  className="login-button"
                  onClick={() => setLoginOpen(true)}
                >
                  {t("nav.login")}
                </Button>
              </Box>
            ) : (
              <img
                className="user-avatar"
                src={
                  authMember?.memberImage
                    ? `${serverApi}/${authMember?.memberImage}`
                    : "/icons/default-user.svg"
                }
                alt={authMember.memberNick}
                aria-haspopup={"true"}
                onClick={handleLogoutClick}
              />
            )}
            <Menu
              anchorEl={anchorEl}
              id="account-menu"
              open={Boolean(anchorEl)}
              onClose={handleCloseLogout}
              onClick={handleCloseLogout}
              PaperProps={{ elevation: 0, className: "account-menu" }}
              transformOrigin={{ horizontal: "right", vertical: "top" }}
              anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
            >
              <MenuItem
                onClick={() => {
                  onDeleteAll();
                  handleLogoutRequest();
                }}
              >
                <ListItemIcon>
                  <Logout fontSize="small" />
                </ListItemIcon>
                {t("nav.logout")}
              </MenuItem>
            </Menu>
          </Stack>
        </Stack>
        <Stack className={"header-frame"}>
          <Stack className={"detail"}>
            <Box className={"head-main-txt"}>
              {t("hero.title")}
            </Box>
            <Box className={"wel-txt"}>
              {t("hero.text")}
            </Box>
            {/* ECOLOOP: foyda qayerga ketishini ko'rsatadigan chiziq */}
            <Box className={"profit-split"}>
              <span className={"profit-split-title"}>
                {t("hero.splitTitle")}
              </span>
              <div className={"profit-bar"} aria-hidden="true">
                <span className={"profit-business"} style={{ flex: 70 }} />
                <span className={"profit-events"} style={{ flex: 15 }} />
                <span className={"profit-partners"} style={{ flex: 9 }} />
                <span className={"profit-charity"} style={{ flex: 6 }} />
              </div>
              <ul className={"profit-legend"}>
                <li className={"profit-business"}>
                  <b>₩70,000</b> {t("hero.split.business")}
                </li>
                <li className={"profit-events"}>
                  <b>₩15,000</b> {t("hero.split.events")}
                </li>
                <li className={"profit-partners"}>
                  <b>₩9,000</b> {t("hero.split.kids")}
                </li>
                <li className={"profit-charity"}>
                  <b>₩6,000</b> {t("hero.split.fund")}
                </li>
              </ul>
            </Box>
            <Box className={"signup"}>
              {!authMember ? (
                <Button
                  variant={"contained"}
                  className={"signup-button"}
                  onClick={() => setSignupOpen(true)}
                >
                  {t("hero.signup")}
                </Button>
              ) : null}
              <NavLink to="/products" className={"browse-link"}>
                {t("hero.browse")}
              </NavLink>
            </Box>
          </Stack>
          <Box className={"logo-frame"}>
            <LoopMark
              className={"logo-img"}
              size={520}
              strokeWidth={6}
              stroke={"#fff"}
              animated
            />
            <ul className={"loop-legend"}>
              <li className="chip chip_DAIRY">{t("category.DAIRY")}</li>
              <li className="chip chip_FEED">{t("category.FEED")}</li>
              <li className="chip chip_GRAIN">{t("category.GRAIN")}</li>
              <li className="chip chip_FERTILIZER">{t("category.FERTILIZER")}</li>
            </ul>
          </Box>
        </Stack>
      </Container>
    </div>
  );
}
