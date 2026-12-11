import React, { useState } from "react";
import { Box, Container } from "@mui/material";
import AgricultureOutlinedIcon from "@mui/icons-material/AgricultureOutlined";
import StorefrontOutlinedIcon from "@mui/icons-material/StorefrontOutlined";
import { useGlobals } from "../../hooks/useGlobals";
import { useT } from "../../hooks/useT";

// ECOLOOP: ikki manzil — katta ferma (sun'iy yo'ldosh ko'rinishi) va sotuv ofisi
const places = [
  {
    key: "farm",
    icon: <AgricultureOutlinedIcon />,
    query: "ll=37.2865,127.5105&t=k&z=16",
  },
  {
    key: "office",
    icon: <StorefrontOutlinedIcon />,
    query: "q=Seongsu%20Station%2C%20Seoul%2C%20South%20Korea&z=16",
  },
] as const;

export default function StoreMap() {
  const t = useT();
  const { lang } = useGlobals();
  const [current, setCurrent] = useState<number>(0);
  const place = places[current];

  return (
    <div className={"address"}>
      <Container>
        <Box className="section_head">
          <div>
            <h2 className="section_title">{t("visit.title")}</h2>
            <p>{t("visit.text")}</p>
          </div>
        </Box>
        <div className="places">
          <div className="places-list">
            {places.map((ele, index) => (
              <button
                key={ele.key}
                type="button"
                className="place"
                aria-pressed={index === current}
                onClick={() => setCurrent(index)}
              >
                {ele.icon}
                <span>
                  <strong>{t(`visit.${ele.key}.name`)}</strong>
                  <span>{t(`visit.${ele.key}.address`)}</span>
                  <span className="place-note">
                    {t(`visit.${ele.key}.note`)}
                  </span>
                </span>
              </button>
            ))}
          </div>
          <iframe
            key={place.key}
            className="places-map"
            title={t(`visit.${place.key}.name`)}
            src={`https://maps.google.com/maps?${place.query}&hl=${lang}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </Container>
    </div>
  );
}
