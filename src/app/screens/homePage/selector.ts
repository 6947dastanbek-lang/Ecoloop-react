import { createSelector } from "reselect";
import { AppRootState } from "../../../lib/types/screen";

const selectHomePage = (state: AppRootState) => state.homePage; //redux store dagi homePage state ni select qilip oldik.
// AppRootState interfaceini select qilip oldik. Bu interface butun appimizni stateini o'z ichiga oladi.

export const retrievePopularProducts = createSelector(
  selectHomePage,
  (HomePage) => HomePage.popularProducts, //homePage state dagi popularProducts ni select qilip oldik.
);

export const retrieveNewProducts = createSelector(
  selectHomePage,
  (HomePage) => HomePage.newProducts,
);

export const retrieveTopUsers = createSelector(
  selectHomePage,
  (HomePage) => HomePage.topUsers,
);
