import { Box, Container, Stack } from "@mui/material";

import { useSelector } from "react-redux";
import { createSelector } from "reselect";
import { retrieveTopUsers } from "./selector";
import { serverApi } from "../../../lib/config";
import { Member } from "../../../lib/types/member";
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
  return (
    <div className="active-users-frame">
      <Container>
        <Stack className="main">
          <Box className="section_head">
            <div>
              <h2 className="section_title">Top eco members</h2>
              <p>Members with the most eco points from paid orders.</p>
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
                      {member.memberPoints} eco points
                    </span>
                  </div>
                );
              })
            ) : (
              <Box className="no-data">No eco points yet. Pay for an order to be the first.</Box>
            )}
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
