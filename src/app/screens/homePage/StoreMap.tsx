import React from "react";
import { Box, Container, Stack } from "@mui/material";
import { useT } from "../../hooks/useT";

export default function StoreMap() {
  const t = useT();
  return (
    <div className={"address"}>
      <Container>
        <Stack className={"address-area"}>
          <Box className="section_head">
            <div>
              <h2 className="section_title">{t("visit.title")}</h2>
              <p>{t("visit.text")}</p>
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
