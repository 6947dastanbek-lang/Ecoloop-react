import React, { useEffect, useRef, useState } from "react";
import { Container } from "@mui/material";
import { impact } from "../../../lib/data/impact";
import { useGlobals } from "../../hooks/useGlobals";
import { useT } from "../../hooks/useT";

// ECOLOOP: raqam ekranga chiqqanda 0 dan o'sib boradi
function CountUp(props: {
  value: number;
  run: boolean;
  format?: (n: number) => string;
}) {
  const { value, run, format } = props;
  const [shown, setShown] = useState<number>(0);

  useEffect(() => {
    if (!run) return;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduce) {
      setShown(value);
      return;
    }
    const start = performance.now();
    const duration = 1600;
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setShown(Math.round(value * eased));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [run, value]);

  return (
    <span className="impact-num">
      {format ? format(shown) : shown.toLocaleString("en-US")}
    </span>
  );
}

const formatWon = (n: number) => `₩${(n / 1000000).toFixed(1)}M`;

export default function Impact() {
  const ref = useRef<HTMLDivElement>(null);
  const t = useT();
  const { lang } = useGlobals();
  const [visible, setVisible] = useState<boolean>(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="impact-frame" ref={ref}>
      <Container>
        <h2 className="section_title">{t("impact.title")}</h2>
        {lang === "ko" ? (
          <p className="impact-sentence">
            {impact.since}년부터 ECOLOOP 수익으로 나무{" "}
            <CountUp value={impact.trees} run={visible} />
            그루를 심고, 해변과 강 정화 활동{" "}
            <CountUp value={impact.cleanups} run={visible} />
            회로 쓰레기 <CountUp value={impact.wasteKg} run={visible} />
            kg을 수거했으며,{" "}
            <CountUp value={impact.countries} run={visible} />
            개국의 환경 단체와 자선 단체에{" "}
            <CountUp value={impact.donatedWon} run={visible} format={formatWon} />
            을 보냈습니다.
          </p>
        ) : (
        <p className="impact-sentence">
          Since {impact.since}, ECOLOOP profit has planted{" "}
          <CountUp value={impact.trees} run={visible} /> trees, paid for{" "}
          <CountUp value={impact.cleanups} run={visible} /> beach and river
          clean-ups that collected{" "}
          <CountUp value={impact.wasteKg} run={visible} /> kg of waste, and sent{" "}
          <CountUp value={impact.donatedWon} run={visible} format={formatWon} />{" "}
          to eco partners and charities in{" "}
          <CountUp value={impact.countries} run={visible} /> countries.
        </p>
        )}
        <p className="impact-note">
          {t("impact.note")}
        </p>
      </Container>
    </div>
  );
}
