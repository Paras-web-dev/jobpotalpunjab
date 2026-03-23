"use client";

import { CandidateSearchIllustration } from "@/assets/illustrations";
import Countroller from "@/components/countroller";
import { ArrowRight, User } from "@/components/icons";
import Reveal from "@/components/Reveal";

type HeroProps = {
  onFindJobs: () => void;
  onHireTalent: () => void;
  onConnectHR: () => void;
};

export default function Hero({ onFindJobs, onHireTalent, onConnectHR }: HeroProps) {
  return (
    <section className="mx-auto grid max-w-[1280px] grid-cols-1 lg:grid-cols-[1.1fr_0.9fr]">
      <Reveal dir="left" className="slow">
        <div className="flex flex-col justify-center px-4 py-14 md:px-8 lg:px-0 lg:pr-12 lg:py-16">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--gold-b)] bg-[var(--gold-dim)] px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.08em] text-[var(--gold)]">
            <span className="h-2 w-2 rounded-full bg-[var(--gold)]" /> No. 1 Recruitment Portal in Punjab
          </div>
          <h1 className="mb-4 font-[var(--font-serif-h)] text-[clamp(1.9rem,4.5vw,3.5rem)] leading-[1.13] tracking-[-0.015em] text-[var(--ink)]">
            Punjab&apos;s Most <span className="text-[var(--gold)]">Trusted</span><br />Hiring Partner
          </h1>
          <p className="mb-7 max-w-[630px] text-[0.95rem] leading-[1.9] text-[var(--ink-2)]">
            Connecting skilled professionals with leading employers across all major cities in Punjab since 2018. We power careers, build teams, and drive growth - with speed, precision, and care.
          </p>

          <div className="mb-9 flex flex-wrap gap-3">
            <button onClick={onFindJobs} className="inline-flex items-center gap-2 rounded-[5px] bg-[var(--navy)] px-7 py-3 text-[0.9rem] font-bold tracking-[0.02em] text-white transition hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(15,30,46,0.3)]">
              Find Jobs Now <ArrowRight className="h-[15px] w-[15px]" />
            </button>
            <button onClick={onHireTalent} className="rounded-[5px] border border-[var(--gold-b)] px-7 py-3 text-[0.9rem] font-bold tracking-[0.02em] text-[var(--gold)] transition hover:-translate-y-0.5 hover:bg-[var(--gold-dim)] hover:shadow-[var(--sh-gold)]">
              Hire Talent
            </button>
          </div>

          <div className="grid grid-cols-2 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--white)] md:grid-cols-4">
            {[
              { target: 5000, suffix: "+", label: "Placements" },
              { target: 800, suffix: "+", label: "Companies" },
              { target: 98, suffix: "%", label: "Satisfaction" },
              { target: 7, suffix: " Yrs", label: "Experience" },
            ].map((item) => (
              <div key={item.label} className="border-r border-b border-[var(--border)] p-4 text-center last:border-r-0 md:border-b-0">
                <div className="font-[var(--font-serif-h)] text-[1.7rem] font-bold text-black"><Countroller to={item.target} suffix={item.suffix} duration={1800} /></div>
                <div className="mt-1 text-[0.68rem] uppercase tracking-[0.07em] text-[var(--muted)]">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal dir="right" delay="d1" className="slow">
        <div className="flex h-full flex-col justify-center gap-4 rounded-2xl border border-[var(--border)] bg-[var(--page-2)] px-4 py-7 shadow-[var(--sh)] sm:px-5 md:px-6 lg:py-10">
          <div className="h-[280px] overflow-hidden rounded-xl border border-[var(--border)] bg-white p-2 sm:h-[320px] md:h-[340px] lg:h-[360px] lg:p-3">
            {/* <HeroIllustration /> */}
            <CandidateSearchIllustration />
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-[var(--border)] bg-white p-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--navy)] text-[var(--gold-lt)]"><User className="h-5 w-5" /></div>
            <div className="flex-1">
              <div className="text-[0.82rem] font-bold text-[var(--ink)]">Mrs. Harpreet Kaur</div>
              <div className="text-[0.68rem] text-[var(--muted)]">Head HR - Mon-Sat, 9AM-7PM</div>
            </div>
            <button onClick={onConnectHR} className="rounded-md border border-[var(--gold-b)] px-3 py-1.5 text-[0.72rem] font-bold text-[var(--gold)] transition hover:bg-[var(--gold-dim)]">
              Connect
            </button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
