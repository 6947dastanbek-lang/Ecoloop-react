import { Box, Container, Stack } from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import TelegramIcon from "@mui/icons-material/Telegram";
import YouTubeIcon from "@mui/icons-material/YouTube";
import { Settings } from "./Settings";
import "../../../css/userPage.css";
import { useGlobals } from "../../hooks/useGlobals";
import { useHistory } from "react-router-dom";
import { serverApi } from "../../../lib/config";
import { MemberType } from "../../../lib/enums/member.enum";

export default function UserPage() {
  const { authMember } = useGlobals();
  const history = useHistory();
  if (!authMember) history.push("/");
  return (
    <div className={"user-page"}>
      <Container>
        <Stack className={"my-page-frame"}>
          <Stack className={"my-page-left"}>
            <h1 className={"menu-name"}>My page</h1>
            <Box className={"menu-content"}>
              <Settings />
            </Box>
          </Stack>

          <Stack className={"my-page-right"}>
            <Box className={"order-info-box"}>
              <Box className={"member-box"}>
                <img
                  src={
                    authMember?.memberImage
                      ? `${serverApi}/${authMember.memberImage}`
                      : "/icons/default-user.svg"
                  }
                  className={"order-user-avatar"}
                  alt=""
                />
                <span className={"order-user-name"}>
                  {authMember?.memberNick}
                </span>
                <span className={"order-user-prof"}>
                  {authMember?.memberType === MemberType.STORE
                    ? "Store"
                    : "Member"}
                </span>
              </Box>
              <Box className={"points-box"}>
                <span className="points-num">
                  {authMember?.memberPoints ?? 0}
                </span>
                <span>eco points earned</span>
              </Box>
              <p className={"user-desc"}>
                {authMember?.memberDesc
                  ? authMember?.memberDesc
                  : "No description"}
              </p>
              <p className={"user-address"}>
                {authMember?.memberAddress
                  ? authMember.memberAddress
                  : "no address"}
              </p>
              <Box className={"user-media-box social"}>
                <FacebookIcon />
                <InstagramIcon />
                <TelegramIcon />
                <YouTubeIcon />
              </Box>
            </Box>
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
