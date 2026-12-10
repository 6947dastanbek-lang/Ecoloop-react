import React, { ReactNode, useEffect, useState } from "react";
import Cookies from "universal-cookie";
import { Member } from "../../lib/types/member";
import { GlobalContext } from "../hooks/useGlobals";
import { getLang, Lang } from "../../lib/i18n";

const ContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const cookies = new Cookies(); //cookie dastup alip
  if (!cookies.get("accessToken")) localStorage.removeItem("memberData"); //bolmasa local storag oshir degen

  const [authMember, setAuthMember] = useState<Member | null>(
    localStorage.getItem("memberData")
      ? JSON.parse(localStorage.getItem("memberData") as string)
      : null,
  );
  // (DEFINE)] orderBuilder state va setOrderBuilder ni Provider ga ulash
  const [orderBuilder, setOrderBuilder] = useState<Date>(new Date());

  // ECOLOOP: tanlangan til localStorage'da saqlanadi
  const [lang, setLangState] = useState<Lang>(getLang());
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  const setLang = (next: Lang) => {
    localStorage.setItem("lang", next);
    setLangState(next);
  };

  console.log("=== verify ===");

  return (
    <GlobalContext.Provider
      value={{
        authMember,
        setAuthMember,
        orderBuilder,
        setOrderBuilder,
        lang,
        setLang,
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
};

export default ContextProvider;
