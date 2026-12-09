import React from "react";
import { Box, Container, Stack } from "@mui/material";
import { donors } from "../../../lib/data/partners";
import { formatPrice } from "../../../lib/config";

// ECOLOOP: katta hajmda sotib olib, ehson fondimizga ehson qilgan fermalar va xaridorlar
export default function Partners() {
  const total = donors.reduce((sum, donor) => sum + donor.donated, 0);
  return (
    <div className={"partners-frame"}>
      <Container>
        <Stack>
          <Box className="section_head">
            <div>
              <h2 className="section_title">Our donors</h2>
              <p>
                Farms and businesses across Korea that buy from us in bulk and
                add a donation to the EcoLoop fund. Together they gave{" "}
                {formatPrice(total)} this year.
              </p>
            </div>
          </Box>
          <div className="partner-list">
            <div className="partner-row partner-head" aria-hidden="true">
              <span>Buyer</span>
              <span>Region</span>
              <span>Bought from us</span>
              <span className="partner-funded">Donated</span>
            </div>
            {donors.map((donor) => (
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
