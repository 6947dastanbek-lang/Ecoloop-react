import { createContext, useContext } from "react";
import { Member } from "../../lib/types/member";
import { Lang } from "../../lib/i18n";

interface GlobalInterface {
  authMember: Member | null;
  setAuthMember: (member: Member | null) => void;
  //  (DEFINE)] orderBuilder: Buyurtmalar o'zgarganda sahifani avto-yangilash uchun state
  orderBuilder: Date;
  setOrderBuilder: (input: Date) => void;
  // ECOLOOP: sayt tili (en / ko)
  lang: Lang;
  setLang: (lang: Lang) => void;
}

export const GlobalContext = createContext<GlobalInterface | undefined>(
  undefined,
);

export const useGlobals = () => {
  const context = useContext(GlobalContext);
  if (context === undefined) throw new Error("useGlobals withit Provider");
  return context;
};
