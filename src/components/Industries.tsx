"use client";

import LogoLoop from "@/components/Indbits";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import { industries } from "@/data/sitedata";

const industryLogos = industries.map((industry) => ({
  title: industry.name,
  node: (
    <div className="flex min-w-[148px] flex-col items-center justify-center gap-3 rounded-xl border border-[var(--border)]/70 px-4 py-5 text-center text-[var(--ink)]">
      <span className="flex h-14 w-14 items-center justify-center text-[var(--gold)]">
        {industry.icon}
      </span>
      <span className="text-[0.8rem] font-semibold leading-tight">{industry.name}</span>
    </div>
  ),
}));

export default function Industries() {
  return (
    <section id="industries" className="bg-[var(--page-2)] px-4 py-16 md:px-8 lg:px-14 lg:py-[88px]">
      <div className="mx-auto max-w-[1280px]">
        <Reveal>
          <SectionHeader
            centered
            label="Industries We Serve"
            title={
              <>
                Hiring Expertise Across Every <span className="text-[var(--gold)]">Sector</span>
              </>
            }
            subtitle="From factory floors to corner offices, we have proven placement expertise across Punjab's most important industries."
          />
        </Reveal>

        <Reveal delay="d1">
          <div className="relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] w-screen overflow-hidden border-y border-[var(--border)] bg-transparent">
            <LogoLoop
              logos={industryLogos}
              speed={10}
              direction="left"
              logoHeight={84}
              gap={16}
              pauseOnHover
              scaleOnHover={false}
              fadeOut
              fadeOutColor="var(--page)"
              ariaLabel="Industries we serve"
              className="py-3"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
