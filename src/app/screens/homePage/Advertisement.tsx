import React, { useState } from "react";
import { Container } from "@mui/material";
import { Link } from "react-router-dom";

// ECOLOOP: Burak dagi video reklama kabi — eco tadbirlar videolari navbat bilan o'ynaydi
const clips = [
  { src: "/video/eco-1.mp4", label: "Tree planting" },
  { src: "/video/eco-2.mp4", label: "Beach clean-up" },
  { src: "/video/eco-3.mp4", label: "Forest clean-up" },
  { src: "/video/eco-4.mp4", label: "Riverbank clean-up" },
  { src: "/video/eco-5.mp4", label: "Seedlings" },
  { src: "/video/eco-6.mp4", label: "Forest" },
  { src: "/video/eco-7.mp4", label: "Kids' garden day" },
];

export default function Advertisement() {
  const [current, setCurrent] = useState<number>(0);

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
            <h2>Your orders pay for days like this</h2>
            <p>
              Clean-ups, tree planting and garden days around the world are
              funded by ECOLOOP profit, together with our eco partners.
            </p>
            <Link to="/products" className="ads-link">
              Start shopping
            </Link>
          </div>
          <div className="ads-clips">
            {clips.map((clip, index) => (
              <button
                key={clip.src}
                className={index === current ? "ads-clip active" : "ads-clip"}
                onClick={() => setCurrent(index)}
                aria-label={`Play ${clip.label}`}
              />
            ))}
            <span className="ads-clip-label">{clips[current].label}</span>
          </div>
        </div>
      </Container>
    </div>
  );
}
