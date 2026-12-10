import React, { useState } from "react";
import { Container } from "@mui/material";
import { Link } from "react-router-dom";
import { useT } from "../../hooks/useT";

// ECOLOOP: Burak dagi video reklama kabi — eco tadbirlar videolari navbat bilan o'ynaydi
const clips = [
  { src: "/video/eco-1.mp4", label: "clip.trees" },
  { src: "/video/eco-2.mp4", label: "clip.beach" },
  { src: "/video/eco-3.mp4", label: "clip.forest" },
  { src: "/video/eco-4.mp4", label: "clip.river" },
  { src: "/video/eco-5.mp4", label: "clip.seedlings" },
  { src: "/video/eco-6.mp4", label: "clip.forest2" },
  { src: "/video/eco-7.mp4", label: "clip.kids" },
] as const;

export default function Advertisement() {
  const [current, setCurrent] = useState<number>(0);
  const t = useT();

  // video tugasa keyingisiga o'tadi, oxirgisidan keyin boshiga qaytadi
  const nextClip = () => setCurrent((current + 1) % clips.length);

  return (
    <div className="ads-store-frame">
      <Container>
        <div className="ads-banner">
          <video
            key={clips[current].src}
            className="ads-video"
            src={clips[current].src}
            autoPlay
            muted
            playsInline
            preload="auto"
            onEnded={nextClip}
          />
          <div className="ads-shade" />
          <div className="ads-text">
            <h2>{t("ads.title")}</h2>
            <p>{t("ads.text")}</p>
            <Link to="/products" className="ads-link">
              {t("ads.cta")}
            </Link>
          </div>
          <div className="ads-clips">
            {clips.map((clip, index) => (
              <button
                key={clip.src}
                className={index === current ? "ads-clip active" : "ads-clip"}
                onClick={() => setCurrent(index)}
                aria-label={t("ads.play", { label: t(clip.label) })}
              />
            ))}
            <span className="ads-clip-label">{t(clips[current].label)}</span>
          </div>
        </div>
      </Container>
    </div>
  );
}
