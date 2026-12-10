import { Box, Container, Stack } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import SwiperCore, { Autoplay, Navigation, Pagination } from "swiper";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import PlaceOutlinedIcon from "@mui/icons-material/PlaceOutlined";
import VolunteerActivismOutlinedIcon from "@mui/icons-material/VolunteerActivismOutlined";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { plans } from "../../../lib/data/plans";
import { localize, TKey } from "../../../lib/i18n";
import { formatPrice } from "../../../lib/config";
import "swiper/css";
import { useT } from "../../hooks/useT";

SwiperCore.use([Autoplay, Navigation, Pagination]);

export default function Events() {
  const t = useT();
  return (
    <div className={"events-frame"}>
      <Container>
        <Stack className={"events-main"}>
          <Box className="section_head">
            <div>
              <h2 className="section_title">{t("events.title")}</h2>
              <p>{t("events.text")}</p>
            </div>
            <Box className={"prev-next-frame"}>
              <button className={"swiper-button-prev"} aria-label={t("events.prev")}>
                <ArrowBackIcon fontSize="small" />
              </button>
              <button className={"swiper-button-next"} aria-label={t("events.next")}>
                <ArrowForwardIcon fontSize="small" />
              </button>
            </Box>
          </Box>

          <Swiper
            className={"events-info"}
            slidesPerView={"auto"}
            spaceBetween={20}
            navigation={{
              nextEl: ".swiper-button-next",
              prevEl: ".swiper-button-prev",
            }}
            pagination={{
              el: ".swiper-pagination",
              clickable: true,
            }}
            autoplay={{
              delay: 4000,
              disableOnInteraction: true,
            }}
          >
            {plans.map((item, number) => {
              const value = localize(item);
              return (
                <SwiperSlide
                  key={number}
                  className={`events-info-frame event_${value.kind}`}
                >
                  <div className="event-tags">
                    <span className={`chip chip_${value.kind}`}>
                      {t(`kind.${value.kind}` as TKey)}
                    </span>
                    <span className={`event-status status_${value.status}`}>
                      {value.status === "DONE"
                        ? t("events.done")
                        : t("events.upcoming")}
                    </span>
                  </div>
                  <strong className="event-title">{value.title}</strong>
                  <p className={"text-desc"}>{value.desc}</p>
                  <p className="event-result">{value.result}</p>
                  <p className="event-organizator">
                    {t("events.with", { author: value.author })}
                  </p>
                  <div className={"bott-info"}>
                    <div className={"bott-info-main"}>
                      <CalendarTodayOutlinedIcon />
                      {value.date}
                    </div>
                    <div className={"bott-info-main"}>
                      <PlaceOutlinedIcon />
                      {value.location}
                    </div>
                    <div className={"bott-info-main event-funded"}>
                      <VolunteerActivismOutlinedIcon />
                      {t("events.funded", { amount: formatPrice(value.funded) })}
                    </div>
                  </div>
                </SwiperSlide>
              );
            })}
          </Swiper>
          <div className={"dot-frame-pagination swiper-pagination"}></div>
        </Stack>
      </Container>
    </div>
  );
}
