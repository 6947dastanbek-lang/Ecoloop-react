import React from "react";
import { Box, Container, Stack } from "@mui/material";
import { Link } from "react-router-dom";
import { useGlobals } from "../../hooks/useGlobals";
import LoopMark from "../loop";
import { useT } from "../../hooks/useT";

export default function Footer() {
  const { authMember } = useGlobals();
  const t = useT();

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
              {t("footer.about")}
            </Box>
          </Stack>
          <Stack className="footer-columns">
            <Box>
              <Box className={"foot-category-title"}>{t("footer.shop")}</Box>
              <Box className={"foot-category-link"}>
                <Link to="/">{t("nav.home")}</Link>
                <Link to="/products">{t("nav.products")}</Link>
                <Link to="/partnership">{t("nav.partnership")}</Link>
                {authMember && <Link to="/orders">{t("nav.orders")}</Link>}
                <Link to="/help">{t("nav.help")}</Link>
              </Box>
            </Box>
            <Box>
              <Box className={"foot-category-title"}>{t("footer.findUs")}</Box>
              <Box className="foot-category-link">
                <span>{t("footer.address")}</span>
                <span>+82 2 1234 5678</span>
                <span>hello@ecoloop.kr</span>
                <span>{t("footer.hours")}</span>
              </Box>
            </Box>
          </Stack>
        </Stack>
        <Stack className={"copyright-txt"}>
          © {new Date().getFullYear()} EcoLoop. {t("footer.rights")}
        </Stack>
      </Container>
    </footer>
  );
}
