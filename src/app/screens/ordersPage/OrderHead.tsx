import React from "react";
import moment from "moment";
import { Order } from "../../../lib/types/order";
import { useT } from "../../hooks/useT";
import { useGlobals } from "../../hooks/useGlobals";

// ECOLOOP: buyurtma kartasining sarlavhasi — sana, mahsulot soni va 3 bosqichli holat
const steps = [
  "orders.step.placed",
  "orders.step.paid",
  "orders.step.delivered",
] as const;

interface OrderHeadProps {
  order: Order;
  step: 1 | 2 | 3;
}

export default function OrderHead(props: OrderHeadProps) {
  const { order, step } = props;
  const t = useT();
  const { lang } = useGlobals();
  // ECOLOOP: litr/kg miqdorlarni emas, mahsulot qatorlarini sanaymiz
  const count = order.orderItems?.length ?? 0;

  return (
    <div className="order-head">
      <div className="order-head-info">
        <strong>
          {moment(order.createdAt)
            .locale(lang === "ko" ? "ko" : "en")
            .format(lang === "ko" ? "YYYY년 M월 D일" : "MMMM D, YYYY")}
        </strong>
        <span>
          {count === 1 ? t("orders.countOne") : t("orders.count", { n: count })}
        </span>
      </div>
      <ol className="order-steps" aria-label={t("orders.status")}>
        {steps.map((label, index) => (
          <li
            key={label}
            className={index < step ? "done" : ""}
            aria-current={index === step - 1 ? "step" : undefined}
          >
            <span className="order-step-dot" />
            {t(label)}
          </li>
        ))}
      </ol>
    </div>
  );
}
