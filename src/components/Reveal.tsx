"use client";

import type { ReactNode } from "react";
import { useReveal } from "@/hooks/useReveal";

type RevealProps = {
  children: ReactNode;
  dir?: "up" | "left" | "right" | "scale";
  delay?: "" | "d1" | "d2" | "d3" | "d4" | "d5" | "d6";
  className?: string;
};

export default function Reveal({ children, dir = "up", delay = "", className = "" }: RevealProps) {
  const [ref, visible] = useReveal();

  return (
    <div ref={ref} className={`reveal ${dir} ${delay} ${visible ? "vis" : ""} ${className}`.trim()}>
      {children}
    </div>
  );
}