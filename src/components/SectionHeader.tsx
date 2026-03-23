import type { ReactNode } from "react";

type SectionHeaderProps = {
  label: string;
  title: ReactNode;
  subtitle: string;
  centered?: boolean;
};

export default function SectionHeader({ label, title, subtitle, centered = false }: SectionHeaderProps) {
  return (
    <div className={`mb-12 ${centered ? "text-center" : ""}`}>
      <div className="mb-2 text-[0.68rem] font-bold uppercase tracking-[0.15em] text-[var(--gold)]">{label}</div>
      <h2 className="mb-3 font-[var(--font-serif-h)] text-[clamp(1.7rem,2.8vw,2.5rem)] leading-[1.22] tracking-[-0.01em] text-[var(--ink)]">{title}</h2>
      <div className={`h-[3px] w-11 rounded-sm bg-[var(--gold)] ${centered ? "mx-auto" : ""}`} />
      <p className={`mt-4 max-w-[530px] text-[0.95rem] leading-[1.84] text-[var(--ink-2)] ${centered ? "mx-auto" : ""}`}>{subtitle}</p>
    </div>
  );
}