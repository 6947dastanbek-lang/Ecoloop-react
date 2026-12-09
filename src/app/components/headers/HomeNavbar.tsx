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

  return (
    <div className="home-navbar">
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
                Home
              </NavLink>
            </Box>
            <Box className={"hover-line"}>
              <NavLink to="/products" activeClassName={"underline"}>
                Products
              </NavLink>
            </Box>
            {authMember ? (
              <Box className={"hover-line"}>
                <NavLink to="/orders" activeClassName={"underline"}>
                  Orders
                </NavLink>
              </Box>
            ) : null}
            {authMember ? (
              <Box className={"hover-line"}>
                <NavLink to="/member-page" activeClassName={"underline"}>
                  My Page
                </NavLink>
              </Box>
            ) : null}
            <Box className={"hover-line"}>
              <NavLink to="/help" activeClassName={"underline"}>
                Help
              </NavLink>
            </Box>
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
                  Login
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
                Logout
              </MenuItem>
            </Menu>
          </Stack>
        </Stack>
        <Stack className={"header-frame"}>
          <Stack className={"detail"}>
            <Box className={"head-main-txt"}>
              Wholesale from our farm. 30% goes back to the planet.
            </Box>
            <Box className={"wel-txt"}>
              EcoLoop runs two companies. Eco Agro Farm sells milk, silage and
              organic fertilizer in bulk, and Eco Tech equips farms with
              vertical towers, spraying drones, milking systems and
              irrigation. 30% of all revenue goes to eco development.
            </Box>
            {/* ECOLOOP: foyda qayerga ketishini ko'rsatadigan chiziq */}
            <Box className={"profit-split"}>
              <span className={"profit-split-title"}>
                Where every ₩100,000 you spend goes
              </span>
              <div className={"profit-bar"} aria-hidden="true">
                <span className={"profit-business"} style={{ flex: 70 }} />
                <span className={"profit-events"} style={{ flex: 15 }} />
                <span className={"profit-partners"} style={{ flex: 9 }} />
                <span className={"profit-charity"} style={{ flex: 6 }} />
              </div>
              <ul className={"profit-legend"}>
                <li className={"profit-business"}>
                  <b>₩70,000</b> runs the farm and the lab
                </li>
                <li className={"profit-events"}>
                  <b>₩15,000</b> tree planting and clean-ups
                </li>
                <li className={"profit-partners"}>
                  <b>₩9,000</b> farm days for kids
                </li>
                <li className={"profit-charity"}>
                  <b>₩6,000</b> donation fund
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
                  Create an account
                </Button>
              ) : null}
              <NavLink to="/products" className={"browse-link"}>
                Browse products
              </NavLink>
            </Box>
          </Stack>
          <Box className={"logo-frame"}>
            <LoopMark
              className={"logo-img"}
              size={520}
              strokeWidth={9}
              stroke={"#2c3d32"}
              animated
            />
            <ul className={"loop-legend"}>
              <li className="chip chip_DAIRY">Milk &amp; dairy</li>
              <li className="chip chip_FEED">Silage & feed</li>
              <li className="chip chip_FERTILIZER">Organic fertilizer</li>
              <li className="chip chip_FARM_TECH">Farm tech</li>
            </ul>
          </Box>
        </Stack>
      </Container>
    </div>
  );
}
