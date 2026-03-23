"use client";

import Countroller from "@/components/countroller";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import { User } from "@/components/icons";
import { features, tags } from "@/data/sitedata";

export default function About() {
  return (
    <section id="about" className="bg-[var(--page)] px-4 py-16 md:px-8 lg:px-14 lg:py-[88px]">
      <div className="mx-auto grid max-w-[1280px] gap-10 lg:grid-cols-2 lg:gap-[72px]">
        <Reveal dir="left">
          <div>
            <SectionHeader
              label="About Us"
              title={<>Bridging <span className="text-[var(--gold)]">Talent & Opportunity</span> Since 2018</>}
              subtitle="JobPortal Punjab is the state's premier recruitment consultancy, headquartered in Fazilka with a statewide footprint. We connect skilled professionals with reputed organizations across Ludhiana, Amritsar, Jalandhar, Patiala, Chandigarh, and beyond."
            />
            <div className="space-y-3">
              {features.map((feature, i) => (
                <Reveal key={feature.title} delay={`d${i + 1}` as "d1" | "d2" | "d3" | "d4"}>
                  <article className="group flex items-start gap-3.5 rounded-lg border border-[var(--border)] bg-white p-4 shadow-[var(--sh-sm)] transition hover:translate-x-1.5 hover:border-[var(--gold-b)] hover:shadow-[var(--sh-gold)]">
                    <div className="mt-0.5 flex h-[34px] w-[34px] flex-shrink-0 items-center justify-center rounded-md border border-[var(--gold-b)] bg-[var(--gold-dim)] text-[var(--gold)] transition group-hover:scale-110 group-hover:border-[rgba(255,255,255,.46)] group-hover:bg-[var(--gold-lt)] group-hover:text-[#2f5fcf] [&>svg]:h-[15px] [&>svg]:w-[15px]">
                      {feature.icon}
                    </div>
                    <div>
                      <h4 className="mb-1 font-[var(--font-serif-s)] text-[0.9rem] font-bold text-[var(--ink)]">{feature.title}</h4>
                      <p className="text-[0.8rem] leading-[1.66] text-[var(--ink-2)]">{feature.desc}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal dir="right">
          <article className="relative overflow-hidden rounded-2xl border border-[var(--border)] bg-white px-7 py-9 text-center shadow-[var(--sh-lg)] transition hover:-translate-y-1 hover:shadow-[0_24px_64px_rgba(28,43,58,0.18)]">
            <div className="absolute inset-x-0 top-0 h-1.5 bg-[linear-gradient(90deg,var(--navy),var(--gold-lt),var(--navy))]" />
            <div className="relative mx-auto mb-5 flex h-[100px] w-[100px] items-center justify-center rounded-full bg-[linear-gradient(135deg,var(--navy-2),var(--navy))] text-[var(--gold-lt)]">
              <div className="absolute inset-[-7px] rounded-full border border-dashed border-[var(--gold-b)] animate-[spin_20s_linear_infinite]" />
              <User className="h-11 w-11" />
            </div>
            <h3 className="mb-1 font-[var(--font-serif-h)] text-[1.28rem] font-bold text-[var(--ink)]">Mrs. Harpreet Kaur</h3>
            <p className="mb-4 text-[0.71rem] font-bold uppercase tracking-[0.09em] text-[var(--gold)]">Head of HR & Recruitment Operations</p>
            <p className="mb-5 text-left text-[0.83rem] leading-[1.78] text-[var(--ink-2)]">
              With over 12 years of deep expertise in talent acquisition, Mrs. Harpreet Kaur personally leads all recruitment operations at JobPortal Punjab. Known for her sharp instinct and professional, empathetic approach, she has been directly responsible for thousands of successful placements. Her guiding principle: right people, right roles, right time.
            </p>
            <div className="mb-5 flex flex-wrap justify-center gap-1.5">
              {tags.map((tag) => (
                <span key={tag} className="rounded-[3px] border border-[var(--gold-b)] bg-[var(--gold-dim)] px-2.5 py-1 text-[0.7rem] font-semibold text-[var(--gold)]">
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex overflow-hidden rounded-lg border border-[var(--border)]">
              {[
                { value: <Countroller to={12} suffix="+" duration={1800} />, label: "Years Exp." },
                { value: <Countroller to={5000} suffix="+" duration={1800} />, label: "Placements" },
                { value: <Countroller to={800} suffix="+" duration={1800} />, label: "Clients" },
              ].map((item, idx) => (
                <div key={item.label} className={`flex-1 p-3 text-center transition hover:bg-[var(--gold-bg)] ${idx !== 2 ? "border-r border-[var(--border)]" : ""}`}>
                  <div className="font-[var(--font-serif-h)] text-[1.4rem] font-bold text-black">{item.value}</div>
                  <div className="mt-0.5 text-[0.66rem] uppercase tracking-[0.07em] text-[var(--muted)]">{item.label}</div>
                </div>
              ))}
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
