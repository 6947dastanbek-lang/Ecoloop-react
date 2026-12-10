import React from "react";
import { useGlobals } from "../../hooks/useGlobals";
import { useT } from "../../hooks/useT";

// ECOLOOP: til tanlash — EN | 한국어
export default function LangSwitch() {
  const { lang, setLang } = useGlobals();
  const t = useT();
  return (
    <div className="lang-switch" role="group" aria-label={t("nav.language")}>
      <button
        type="button"
        aria-pressed={lang === "en"}
        onClick={() => setLang("en")}
      >
        EN
      </button>
      <button
        type="button"
        lang="ko"
        aria-pressed={lang === "ko"}
        onClick={() => setLang("ko")}
      >
        한국어
      </button>
    </div>
  );
}
