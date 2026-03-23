"use client";

import type { CSSProperties, ReactNode } from "react";
import { useMemo, useState } from "react";

export type LogoItem =
  | {
      node: ReactNode;
      href?: string;
      title?: string;
    }
  | {
      src: string;
      alt?: string;
      href?: string;
      title?: string;
    };

export interface LogoLoopProps {
  logos: LogoItem[];
  speed?: number;
  direction?: "left" | "right" | "up" | "down";
  logoHeight?: number;
  gap?: number;
  pauseOnHover?: boolean;
  hoverSpeed?: number;
  fadeOut?: boolean;
  fadeOutColor?: string;
  scaleOnHover?: boolean;
  ariaLabel?: string;
  className?: string;
  style?: CSSProperties;
}

// Higher speed => shorter duration; lower speed => longer duration.
const toSeconds = (speed: number) => {
  const clamped = Math.max(1, speed);
  return Math.max(10, 240 / clamped);
};

const isNodeLogo = (item: LogoItem): item is Extract<LogoItem, { node: ReactNode }> => "node" in item;

export default function LogoLoop({
  logos,
  speed = 80,
  direction = "left",
  logoHeight = 36,
  gap = 20,
  pauseOnHover = true,
  hoverSpeed,
  fadeOut = false,
  fadeOutColor,
  scaleOnHover = false,
  ariaLabel = "Logo loop",
  className = "",
  style,
}: LogoLoopProps) {
  const [hovered, setHovered] = useState(false);
  const duration = useMemo(() => toSeconds(speed), [speed]);
  const animatedDuration = useMemo(() => {
    if (hoverSpeed !== undefined && hovered) return toSeconds(hoverSpeed);
    return duration;
  }, [duration, hovered, hoverSpeed]);
  const reverse = direction === "right" || direction === "down";

  const renderLogo = (item: LogoItem, index: number) => {
    const content = isNodeLogo(item) ? (
      <span className="inline-flex items-center">{item.node}</span>
    ) : (
      <img
        src={item.src}
        alt={item.alt ?? ""}
        title={item.title}
        className="h-full w-auto object-contain"
        loading="lazy"
        decoding="async"
      />
    );

    const wrapped = item.href ? (
      <a href={item.href} target="_blank" rel="noreferrer noopener" className="inline-flex items-center rounded">
        {content}
      </a>
    ) : (
      content
    );

    return (
      <li
        key={`${item.title ?? "logo"}-${index}`}
        className={`flex h-[var(--logo-height)] flex-none items-center ${scaleOnHover ? "transition-transform duration-300 hover:scale-110" : ""}`}
        style={{ marginRight: "var(--logo-gap)" }}
      >
        {wrapped}
      </li>
    );
  };

  return (
    <div
      role="region"
      aria-label={ariaLabel}
      className={`relative w-full overflow-hidden ${className}`.trim()}
      style={
        {
          "--logo-height": `${logoHeight}px`,
          "--logo-gap": `${gap}px`,
          ...style,
        } as CSSProperties
      }
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {fadeOut && (
        <>
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16"
            style={{ background: `linear-gradient(to right, ${fadeOutColor ?? "var(--page)"} 0%, transparent 100%)` }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16"
            style={{ background: `linear-gradient(to left, ${fadeOutColor ?? "var(--page)"} 0%, transparent 100%)` }}
          />
        </>
      )}

      <div
        className="flex w-max"
        style={{
          animation: `logoLoopScroll ${animatedDuration}s linear infinite`,
          animationDirection: reverse ? "reverse" : "normal",
          animationPlayState: pauseOnHover && hovered ? "paused" : "running",
        }}
      >
        <ul className="flex items-center">{logos.map(renderLogo)}</ul>
        <ul className="flex items-center">{logos.map((item, i) => renderLogo(item, i + logos.length))}</ul>
      </div>
    </div>
  );
}
