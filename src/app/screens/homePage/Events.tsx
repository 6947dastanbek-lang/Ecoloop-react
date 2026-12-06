import { Box, Container, Stack } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import SwiperCore, { Autoplay, Navigation, Pagination } from "swiper";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import PlaceOutlinedIcon from "@mui/icons-material/PlaceOutlined";
import VolunteerActivismOutlinedIcon from "@mui/icons-material/VolunteerActivismOutlined";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { plans, ProjectKindLabel } from "../../../lib/data/plans";
import { formatPrice } from "../../../lib/config";
import "swiper/css";

SwiperCore.use([Autoplay, Navigation, Pagination]);

export default function Events() {
  return (
    <div className={"events-frame"}>
      <Container>
        <Stack className={"events-main"}>
          <Box className="section_head">
            <div>
              <h2 className="section_title">Projects your orders funded</h2>
              <p>Where ECOLOOP profit went this year, and what comes next.</p>
            </div>
            <Box className={"prev-next-frame"}>
              <button className={"swiper-button-prev"} aria-label="Previous">
                <ArrowBackIcon fontSize="small" />
              </button>
              <button className={"swiper-button-next"} aria-label="Next">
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
            {plans.map((value, number) => {
              return (
                <SwiperSlide
                  key={number}
                  className={`events-info-frame event_${value.kind}`}
                >
                  <div className="event-tags">
                    <span className={`chip chip_${value.kind}`}>
                      {ProjectKindLabel[value.kind]}
                    </span>
                    <span className={`event-status status_${value.status}`}>
                      {value.status === "DONE" ? "Done" : "Upcoming"}
                    </span>
                  </div>
                  <strong className="event-title">{value.title}</strong>
                  <p className={"text-desc"}>{value.desc}</p>
                  <p className="event-result">{value.result}</p>
                  <p className="event-organizator">With {value.author}</p>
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
                      {formatPrice(value.funded)} from ECOLOOP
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
