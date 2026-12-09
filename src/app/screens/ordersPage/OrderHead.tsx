import React from "react";
import moment from "moment";
import { Order } from "../../../lib/types/order";

// ECOLOOP: buyurtma kartasining sarlavhasi — sana, mahsulot soni va 3 bosqichli holat
const steps = ["Placed", "Paid", "Delivered"];

interface OrderHeadProps {
  order: Order;
  step: 1 | 2 | 3;
}

export default function OrderHead(props: OrderHeadProps) {
  const { order, step } = props;
  // ECOLOOP: litr/kg miqdorlarni emas, mahsulot qatorlarini sanaymiz
  const count = order.orderItems?.length ?? 0;

  return (
    <div className="order-head">
      <div className="order-head-info">
        <strong>{moment(order.createdAt).format("MMMM D, YYYY")}</strong>
        <span>
          {count} {count === 1 ? "product" : "products"}
        </span>
      </div>
      <ol className="order-steps" aria-label="Order status">
        {steps.map((label, index) => (
          <li
            key={label}
            className={index < step ? "done" : ""}
            aria-current={index === step - 1 ? "step" : undefined}
          >
            <span className="order-step-dot" />
            {label}
          </li>
        ))}
      </ol>
    </div>
  );
}
