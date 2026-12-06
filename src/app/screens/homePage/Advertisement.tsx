import React from "react";
import { Container } from "@mui/material";
import { Link } from "react-router-dom";
import LoopMark from "../../components/loop";

// ECOLOOP: Burak dagi video reklama o'rniga yetkazib berish banneri qoydim endi ozgartiraman video qoyip!
export default function Advertisement() {
  return (
    <div className="ads-store-frame">
      <Container>
        <div className="ads-banner">
          <div className="ads-text">
            <h2>Delivery is free from ₩50,000</h2>
            <p>
              Below that, delivery anywhere in Korea is a flat ₩3,000. Mix
              categories freely, it all counts toward the same total.
            </p>
            <Link to="/products" className="ads-link">
              Start shopping
            </Link>
          </div>
          <LoopMark
            className="ads-loop"
            size={300}
            strokeWidth={10}
            stroke="#7fc48f"
          />
        </div>
      </Container>
    </div>
  );
}
