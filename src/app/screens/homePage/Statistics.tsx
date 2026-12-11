import React from "react";
import { Box, Container, Stack } from "@mui/material";
import { useT } from "../../hooks/useT";

// ECOLOOP: do'kon qoidalari — raqamlar backend mantiqidan olingan
export default function Statistics() {
  const t = useT();
  return (
    <div className={"static-frame"}>
      <Container>
        <Stack className="info">
          <Stack className="static-box">
            <Box className="static-num">5</Box>
            <Box className="static-text">{t("stats.categories")}</Box>
          </Stack>
          <Stack className="static-box">
            <Box className="static-num">₩100,000</Box>
            <Box className="static-text">{t("stats.minOrder")}</Box>
          </Stack>
          <Stack className="static-box">
            <Box className="static-num">+1</Box>
            <Box className="static-text">{t("stats.points")}</Box>
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
