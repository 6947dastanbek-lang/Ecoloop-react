import React, { useEffect, useRef, useState } from "react";
import { Container } from "@mui/material";
import { impact } from "../../../lib/data/impact";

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
        <h2 className="section_title">What your orders have done</h2>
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
        <p className="impact-note">
          We update these numbers after each project report.
        </p>
      </Container>
    </div>
  );
}
