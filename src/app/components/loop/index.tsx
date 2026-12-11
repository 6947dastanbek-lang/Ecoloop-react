import React from "react";

/** ECOLOOP brend belgisi: cheksizlik (loop) chizig'i */
export const LOOP_PATH =
  "M100,60 C125,20 180,20 180,60 C180,100 125,100 100,60 C75,20 20,20 20,60 C20,100 75,100 100,60 Z";

const CATEGORY_DOTS = ["#3e7b4f", "#2e5bd8", "#b97a0f", "#b5482f", "#8a4fa3"];

interface LoopMarkProps {
  size?: number;
  stroke?: string;
  strokeWidth?: number;
  /** kategoriya nuqtasi loop bo'ylab harakatlanadi */
  animated?: boolean;
  className?: string;
}

export default function LoopMark(props: LoopMarkProps) {
  const {
    size = 40,
    stroke = "#7fc48f",
    strokeWidth = 12,
    animated = false,
    className,
  } = props;
  return (
    <svg
      className={className}
      width={size}
      height={size * 0.6}
      viewBox="0 0 200 120"
      fill="none"
      aria-hidden="true"
    >
      <path
        d={LOOP_PATH}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {animated &&
        CATEGORY_DOTS.map((color, index) => (
          <circle key={color} r="7" fill={color} stroke="#fff" strokeWidth="2.5">
            <animateMotion
              dur="9s"
              repeatCount="indefinite"
              path={LOOP_PATH}
              begin={`${(-index * 9) / CATEGORY_DOTS.length}s`}
            />
          </circle>
        ))}
    </svg>
  );
}
