import React from "react";

interface DaisyProps {
  petalColor?: "coral" | "olive" | "caramel";
  className?: string;
}

/**
 * Paper-cutout 5-petal daisy sticker inspired by @mlc.preschool's Instagram graphics.
 */
export function PaperDaisy({ petalColor = "coral", className = "" }: DaisyProps) {
  const fill =
    petalColor === "olive"
      ? "var(--mlc-olive)"
      : petalColor === "caramel"
      ? "var(--mlc-caramel)"
      : "var(--mlc-coral)";

  return (
    <svg
      viewBox="0 0 96 96"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Cream paper-cutout sticker backing */}
      <g fill="var(--mlc-cream)" stroke="var(--mlc-cream)" strokeWidth="10" strokeLinejoin="round">
        <circle cx="48" cy="24" r="15" />
        <circle cx="71" cy="40" r="15" />
        <circle cx="62" cy="67" r="15" />
        <circle cx="34" cy="67" r="15" />
        <circle cx="25" cy="40" r="15" />
      </g>
      {/* 5 Colored Petals */}
      <g fill={fill}>
        <circle cx="48" cy="24" r="14" />
        <circle cx="71" cy="40" r="14" />
        <circle cx="62" cy="67" r="14" />
        <circle cx="34" cy="67" r="14" />
        <circle cx="25" cy="40" r="14" />
      </g>
      {/* Warm Cream Center */}
      <circle cx="48" cy="48" r="11" fill="var(--mlc-cream)" />
    </svg>
  );
}

/**
 * Hand-drawn doodle star inspired by @mlc.preschool's "Little Then, Look at Me Now!" post.
 */
export function DoodleStar({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M24 5L28.5 17.5L42 18.5L31.5 27L35 40.5L24 33L13 40.5L16.5 27L6 18.5L19.5 17.5L24 5Z"
        stroke="var(--mlc-espresso)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
