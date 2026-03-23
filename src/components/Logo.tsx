import type { SVGProps } from "react";

type LogoProps = SVGProps<SVGSVGElement> & {
  width?: number;
  height?: number;
};

export default function Logo({ width = 40, height = 40, className = "", ...rest }: LogoProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width={width} height={height} className={className} aria-label="Job Portal Punjab" {...rest}>
      <circle cx="88" cy="88" r="68" fill="none" stroke="#2563EB" strokeWidth="16" />
      <line x1="136" y1="136" x2="150" y2="150" stroke="#2563EB" strokeWidth="16" strokeLinecap="round" />
      <line x1="148" y1="148" x2="174" y2="174" stroke="#22C55E" strokeWidth="16" strokeLinecap="round" />
      <text x="88" y="88" textAnchor="middle" dominantBaseline="middle" fontFamily="'Arial Rounded MT Bold', 'Arial', sans-serif" fontWeight="800" fontSize="22" fill="#2563EB">
        <tspan x="88" dy="-10">Job Portal</tspan>
        <tspan x="88" dy="26">Punjab</tspan>
      </text>
    </svg>
  );
}