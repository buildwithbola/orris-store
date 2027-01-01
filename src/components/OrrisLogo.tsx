import React from "react";

interface OrrisMarkProps {
  tone?: "dark" | "light" | "gold";
  className?: string;
  draw?: boolean;
}

/**
 * Bespoke Octagonal Flacon Crest inspired by ORRIS's turned-walnut octagonal glass bottles.
 * Clean 1.35px fine-line architectural SVG with Didone inner oval and Champagne Gold droplet point.
 */
export function OrrisMark({
  tone = "dark",
  className = "h-7 w-6",
}: OrrisMarkProps) {
  const stroke =
    tone === "gold"
      ? "#D4AF72"
      : tone === "light"
        ? "#FAF8F4"
        : "#12100E";
  const accent = tone === "dark" ? "#7A522B" : "#D4AF72";

  return (
    <svg
      viewBox="0 0 36 44"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Turned cylindrical wood cap silhouette */}
      <rect
        x="12"
        y="3"
        width="12"
        height="7"
        rx="1"
        stroke={stroke}
        strokeWidth="1.35"
      />
      {/* Neck collar */}
      <line x1="14" y1="10" x2="14" y2="13" stroke={stroke} strokeWidth="1.35" />
      <line x1="22" y1="10" x2="22" y2="13" stroke={stroke} strokeWidth="1.35" />
      {/* Octagonal glass flacon body */}
      <path
        d="M11 13H25L32 20V34L25 41H11L4 34V20L11 13Z"
        stroke={stroke}
        strokeWidth="1.35"
        strokeLinejoin="miter"
      />
      {/* Inner Didone O oval */}
      <ellipse
        cx="18"
        cy="27"
        rx="6.2"
        ry="7.8"
        stroke={stroke}
        strokeWidth="1.25"
      />
      {/* Fine vertical atomizer stem */}
      <line x1="18" y1="13" x2="18" y2="18.2" stroke={accent} strokeWidth="1.25" />
      {/* Signature Champagne Gold / Burnished Bronze essence droplet */}
      <circle cx="18" cy="27" r="1.8" fill={accent} />
    </svg>
  );
}

interface OrrisLogoProps {
  tone?: "dark" | "light";
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function OrrisLogo({
  tone = "dark",
  size = "md",
  className = "",
}: OrrisLogoProps) {
  const color = tone === "dark" ? "text-[#12100E]" : "text-[#FAF8F4]";
  const markSize =
    size === "sm"
      ? "h-[26px] w-[22px]"
      : size === "lg"
        ? "h-[42px] w-[34px]"
        : "h-[32px] w-[26px]";
  const textSize =
    size === "sm"
      ? "text-[20px] sm:text-[22px]"
      : size === "lg"
        ? "text-[34px] sm:text-[42px]"
        : "text-[26px] sm:text-[30px]";

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${color} ${className}`.trim()}>
      <OrrisMark tone={tone} className={`shrink-0 ${markSize}`} />
      <span
        className={`font-display font-normal leading-none tracking-[0.22em] ${textSize}`}
        style={{ marginRight: "-0.22em" }}
      >
        ORRIS
      </span>
    </span>
  );
}
