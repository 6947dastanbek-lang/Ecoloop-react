import React from "react";
import { Box, Container, Stack } from "@mui/material";

export default function StoreMap() {
  return (
    <div className={"address"}>
      <Container>
        <Stack className={"address-area"}>
          <Box className="section_head">
            <div>
              <h2 className="section_title">Visit the store</h2>
              <p>Seongsu-dong, Seongdong-gu, Seoul · open daily 10:00–20:00</p>
            </div>
          </Box>
          <iframe
            title="EcoLoop store map"
            src="https://maps.google.com/maps?q=Seongsu%20Station%2C%20Seoul%2C%20South%20Korea&output=embed"
            width="100%"
            height="420"
            style={{ border: 0, borderRadius: "14px" }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </Stack>
      </Container>
    </div>
  );
}
