import React from "react";
import { Box, Container, Stack } from "@mui/material";
import { partners } from "../../../lib/data/partners";
import { formatPrice } from "../../../lib/config";

// ECOLOOP: foyda yuboriladigan hamkor tashkilotlar ro'yxati
export default function Partners() {
  return (
    <div className={"partners-frame"}>
      <Container>
        <Stack>
          <Box className="section_head">
            <div>
              <h2 className="section_title">Our eco partners</h2>
              <p>
                Local groups we send profit to. They run the projects, we pay
                for them and share their reports with you.
              </p>
            </div>
          </Box>
          <div className="partner-list">
            <div className="partner-row partner-head" aria-hidden="true">
              <span>Partner</span>
              <span>Country</span>
              <span>Since</span>
              <span className="partner-funded">Funded so far</span>
            </div>
            {partners.map((partner) => (
              <div className="partner-row" key={partner.name}>
                <div className="partner-name">
                  <strong>{partner.name}</strong>
                  <span>{partner.focus}</span>
                </div>
                <span className="partner-country">{partner.country}</span>
                <span className="partner-since">{partner.since}</span>
                <span className="partner-funded">
                  {formatPrice(partner.funded)}
                </span>
              </div>
            ))}
          </div>
        </Stack>
      </Container>
    </div>
  );
}
