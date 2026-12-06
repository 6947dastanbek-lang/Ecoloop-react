import React from "react";
import { Box, Container, Stack } from "@mui/material";

// ECOLOOP: do'kon qoidalari — raqamlar backend mantiqidan olingan
export default function Statistics() {
  return (
    <div className={"static-frame"}>
      <Container>
        <Stack className="info">
          <Stack className="static-box">
            <Box className="static-num">4</Box>
            <Box className="static-text">categories, one store</Box>
          </Stack>
          <Stack className="static-box">
            <Box className="static-num">₩50,000</Box>
            <Box className="static-text">free delivery from this total</Box>
          </Stack>
          <Stack className="static-box">
            <Box className="static-num">+1</Box>
            <Box className="static-text">eco point for every paid order</Box>
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
