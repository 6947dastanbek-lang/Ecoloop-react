import { useCallback } from "react";
import { useGlobals } from "./useGlobals";
import { translate, TKey } from "../../lib/i18n";

// ECOLOOP: komponentlarda tarjima — t("nav.home")
export const useT = () => {
  const { lang } = useGlobals();
  return useCallback(
    (key: TKey, vars?: Record<string, string | number>) =>
      translate(lang, key, vars),
    [lang],
  );
};
