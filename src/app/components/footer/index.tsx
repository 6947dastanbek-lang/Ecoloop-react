import React from "react";
import { Box, Container, Stack } from "@mui/material";
import { Link } from "react-router-dom";
import { useGlobals } from "../../hooks/useGlobals";
import LoopMark from "../loop";

export default function Footer() {
  const { authMember } = useGlobals();

  return (
    <footer className="footer">
      <Container>
        <Stack className="footer-top">
          <Stack className="footer-about">
            <Link to="/" className="brand">
              <LoopMark size={34} strokeWidth={16} />
              ecoloop
            </Link>
            <Box className={"foot-desc-txt"}>
              EcoLoop runs Eco Agro Farm in Icheon and the Eco Tech lab in
              Seoul, selling wholesale to farms and businesses across Korea.
              30% of our revenue goes to tree planting, farm days for kids and
              our donation fund.
            </Box>
          </Stack>
          <Stack className="footer-columns">
            <Box>
              <Box className={"foot-category-title"}>Shop</Box>
              <Box className={"foot-category-link"}>
                <Link to="/">Home</Link>
                <Link to="/products">Products</Link>
                {authMember && <Link to="/orders">Orders</Link>}
                <Link to="/help">Help</Link>
              </Box>
            </Box>
            <Box>
              <Box className={"foot-category-title"}>Find us</Box>
              <Box className="foot-category-link">
                <span>Seongsu-dong, Seongdong-gu, Seoul</span>
                <span>+82 2 1234 5678</span>
                <span>hello@ecoloop.kr</span>
                <span>Daily 10:00–20:00</span>
              </Box>
            </Box>
          </Stack>
        </Stack>
        <Stack className={"copyright-txt"}>
          © {new Date().getFullYear()} EcoLoop. All rights reserved.
        </Stack>
      </Container>
    </footer>
  );
}
