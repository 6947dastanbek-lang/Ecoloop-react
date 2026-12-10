import { Box, Container, Stack } from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import TelegramIcon from "@mui/icons-material/Telegram";
import YouTubeIcon from "@mui/icons-material/YouTube";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import PlaceOutlinedIcon from "@mui/icons-material/PlaceOutlined";
import LoopMark from "../../components/loop";
import { Settings } from "./Settings";
import "../../../css/userPage.css";
import { useGlobals } from "../../hooks/useGlobals";
import { useHistory } from "react-router-dom";
import { serverApi } from "../../../lib/config";
import { MemberType } from "../../../lib/enums/member.enum";
import { useT } from "../../hooks/useT";

export default function UserPage() {
  const { authMember } = useGlobals();
  const t = useT();
  const history = useHistory();
  if (!authMember) history.push("/");
  return (
    <div className={"user-page"}>
      <Container>
        <Stack className={"my-page-frame"}>
          <Stack className={"my-page-left"}>
            <h1 className={"menu-name"}>{t("user.title")}</h1>
            <Box className={"menu-content"}>
              <div className={"settings-head"}>
                <h2>{t("user.edit")}</h2>
                <p>{t("user.editText")}</p>
              </div>
              <Settings />
            </Box>
          </Stack>

          <Stack className={"my-page-right"}>
            <Box className={"profile-card"}>
              <div className={"profile-cover"}>
                <LoopMark
                  size={120}
                  strokeWidth={10}
                  stroke={"rgba(127,196,143,0.35)"}
                />
              </div>
              <img
                src={
                  authMember?.memberImage
                    ? `${serverApi}/${authMember.memberImage}`
                    : "/icons/default-user.svg"
                }
                className={"profile-avatar"}
                alt=""
              />
              <div className={"profile-name"}>
                <strong>{authMember?.memberNick}</strong>
                <span className={"profile-role"}>
                  {authMember?.memberType === MemberType.STORE
                    ? t("orders.store")
                    : t("orders.member")}
                </span>
              </div>
              <div className={"profile-points"}>
                <span className="points-num">
                  {authMember?.memberPoints ?? 0}
                </span>
                <span>
                  {t("user.pointsText")}
                </span>
              </div>
              <ul className={"profile-facts"}>
                <li>
                  <InfoOutlinedIcon fontSize="small" />
                  {authMember?.memberDesc
                    ? authMember.memberDesc
                    : t("user.noDesc")}
                </li>
                <li>
                  <PlaceOutlinedIcon fontSize="small" />
                  {authMember?.memberAddress
                    ? authMember.memberAddress
                    : t("user.noAddress")}
                </li>
              </ul>
              <Box className={"profile-social"}>
                <a href="#facebook" aria-label="Facebook">
                  <FacebookIcon fontSize="small" />
                </a>
                <a href="#instagram" aria-label="Instagram">
                  <InstagramIcon fontSize="small" />
                </a>
                <a href="#telegram" aria-label="Telegram">
                  <TelegramIcon fontSize="small" />
                </a>
                <a href="#youtube" aria-label="YouTube">
                  <YouTubeIcon fontSize="small" />
                </a>
              </Box>
            </Box>
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
