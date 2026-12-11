import React from "react";
import { Container } from "@mui/material";
import { Link } from "react-router-dom";
import { useT } from "../../hooks/useT";

// ECOLOOP: do'kondan alohida — texnika bo'yicha hamkorlikka taklif
export default function PartnershipBand() {
  const t = useT();
  return (
    <div className="partnership-band">
      <Container>
        <div className="partnership-band-inner">
          <div>
            <h2>{t("partnership.title")}</h2>
            <p>{t("partnership.bandText")}</p>
          </div>
          <Link to="/partnership">{t("partnership.bandLink")}</Link>
        </div>
      </Container>
    </div>
  );
}
