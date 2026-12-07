import React from "react";
import { Box } from "@mui/material";
import { Link } from "react-router-dom";

// ECOLOOP: buyurtmalar tabi bo'sh bo'lganda — markazda ikonka, sarlavha va izoh
interface OrdersEmptyProps {
  icon: React.ReactNode;
  title: string;
  text: string;
  showShopLink?: boolean;
}

export default function OrdersEmpty(props: OrdersEmptyProps) {
  const { icon, title, text, showShopLink = false } = props;
  return (
    <Box className="empty-state">
      <span className="empty-state-icon">{icon}</span>
      <strong>{title}</strong>
      <span>{text}</span>
      {showShopLink && (
        <Link to="/products" className="empty-state-link">
          Browse products
        </Link>
      )}
    </Box>
  );
}
