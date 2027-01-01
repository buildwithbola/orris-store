import React from "react";

interface IconProps {
  className?: string;
}

export function VialIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="square" strokeLinejoin="miter" className={className} aria-hidden="true">
      <rect x="9" y="3" width="6" height="4" rx="0.5" />
      <path d="M10 7H14V19.5L12.6 21H11.4L10 19.5V7Z" />
      <line x1="10" y1="12.5" x2="14" y2="12.5" />
    </svg>
  );
}

export function FlaconIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="square" strokeLinejoin="miter" className={className} aria-hidden="true">
      <rect x="9" y="3" width="6" height="3.5" rx="0.5" />
      <path d="M9.5 6.5H14.5L17.5 10V17L14.5 20.5H9.5L6.5 17V10L9.5 6.5Z" />
      <line x1="6.5" y1="13.5" x2="17.5" y2="13.5" />
    </svg>
  );
}

export function CandleIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="square" strokeLinejoin="miter" className={className} aria-hidden="true">
      <path d="M12 3.5C13.5 5.3 13.8 7 12 8.4C10.2 7 10.5 5.3 12 3.5Z" />
      <rect x="6.5" y="10.5" width="11" height="10" rx="0.8" />
      <line x1="12" y1="8.4" x2="12" y2="10.5" />
    </svg>
  );
}

export function LeafIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="square" strokeLinejoin="miter" className={className} aria-hidden="true">
      <path d="M5 19C5 11.5 10.5 5 19 5C19 13.5 12.5 19 5 19Z" />
      <path d="M5 19L13.5 10.5" />
    </svg>
  );
}

export function GiftBoxIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="square" strokeLinejoin="miter" className={className} aria-hidden="true">
      <rect x="4" y="8" width="16" height="4" rx="0.5" />
      <rect x="5.5" y="12" width="13" height="8.5" rx="0.5" />
      <line x1="12" y1="8" x2="12" y2="20.5" />
      <path d="M12 8C10.2 8 8.5 6.8 8.5 5.4C8.5 4.4 9.6 4 10.5 4.8L12 8Z" />
      <path d="M12 8C13.8 8 15.5 6.8 15.5 5.4C15.5 4.4 14.4 4 13.5 4.8L12 8Z" />
    </svg>
  );
}

export function RoomIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="square" strokeLinejoin="miter" className={className} aria-hidden="true">
      <path d="M4 10.5L12 4.5L20 10.5V19.5H4V10.5Z" />
      <rect x="9.5" y="13.5" width="5" height="6" />
    </svg>
  );
}
