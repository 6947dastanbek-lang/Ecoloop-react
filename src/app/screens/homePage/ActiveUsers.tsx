import { Box, Container, Stack } from "@mui/material";

import { useSelector } from "react-redux";
import { createSelector } from "reselect";
import { retrieveTopUsers } from "./selector";
import { serverApi } from "../../../lib/config";
import { Member } from "../../../lib/types/member";
import { useT } from "../../hooks/useT";
//**REDUX SLICE & SELECTOR **/

const topUsersRetrieve = createSelector(
  // bu selectorni ishlatib, redux store dagi topUsers ni select qilip oldik. Bu bizga component ichida redux store dagi data ni ishlatish imkonini beradi.
  retrieveTopUsers,
  (topUsers) => ({
    topUsers,
  }),
);

export default function ActiveUsers() {
  const { topUsers } = useSelector(topUsersRetrieve); //bu bizga component ichida redux store dagi data ni ishlatish imkonini beradi.
  const t = useT();
  return (
    <div className="active-users-frame">
      <Container>
        <Stack className="main">
          <Box className="section_head">
            <div>
              <h2 className="section_title">{t("users.title")}</h2>
              <p>{t("users.text")}</p>
            </div>
          </Box>
          <Stack className="cards-frame">
            {topUsers.length !== 0 ? (
              topUsers.map((member: Member) => {
                const imagePath = member.memberImage
                  ? `${serverApi}/${member.memberImage}`
                  : "/icons/default-user.svg";
                return (
                  <div key={member._id} className={"member-card"}>
                    <img src={imagePath} alt="" />
                    <span className="member-nickname">{member.memberNick}</span>
                    <span className="member-points">
                      {t("users.points", { n: member.memberPoints })}
                    </span>
                  </div>
                );
              })
            ) : (
              <Box className="no-data">{t("users.empty")}</Box>
            )}
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
