import React from "react";
import { Box, Container, Stack } from "@mui/material";
import { donors } from "../../../lib/data/partners";
import { formatPrice } from "../../../lib/config";
import { localize } from "../../../lib/i18n";
import { useT } from "../../hooks/useT";

// ECOLOOP: katta hajmda sotib olib, ehson fondimizga ehson qilgan fermalar va xaridorlar
export default function Partners() {
  const total = donors.reduce((sum, donor) => sum + donor.donated, 0);
  const t = useT();
  return (
    <div className={"partners-frame"}>
      <Container>
        <Stack>
          <Box className="section_head">
            <div>
              <h2 className="section_title">{t("donors.title")}</h2>
              <p>{t("donors.text", { total: formatPrice(total) })}</p>
            </div>
          </Box>
          <div className="partner-list">
            <div className="partner-row partner-head" aria-hidden="true">
              <span>{t("donors.buyer")}</span>
              <span>{t("donors.region")}</span>
              <span>{t("donors.bought")}</span>
              <span className="partner-funded">{t("donors.donated")}</span>
            </div>
            {donors.map(localize).map((donor) => (
              <div className="partner-row" key={donor.name}>
                <div className="partner-name">
                  <strong>{donor.name}</strong>
                  <span>{donor.focus}</span>
                </div>
                <span className="partner-country">{donor.region}</span>
                <span className="partner-since">{donor.bought}</span>
                <span className="partner-funded">
                  {formatPrice(donor.donated)}
                </span>
              </div>
            ))}
          </div>
        </Stack>
      </Container>
    </div>
  );
}
