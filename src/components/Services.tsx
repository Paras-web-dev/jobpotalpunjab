import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import { services } from "@/data/sitedata";

export default function Services() {
  return (
    <section id="services" className="bg-[var(--page-2)] px-4 py-16 md:px-8 lg:px-14 lg:py-[88px]">
      <div className="mx-auto max-w-[1280px]">
        <Reveal>
          <SectionHeader
            centered
            label="What We Do"
            title={<>Comprehensive <span className="text-[var(--gold)]">Recruitment Services</span></>}
            subtitle="From entry-level hiring to C-suite searches, we deliver complete talent solutions tailored for Punjab's dynamic business landscape."
          />
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={`d${(i % 3) + 1}` as "d1" | "d2" | "d3"}>
              <article className="group relative overflow-hidden rounded-xl border border-[var(--border)] bg-white p-6 transition hover:-translate-y-1.5 hover:border-[var(--gold-b)] hover:shadow-[var(--sh-gold)]">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--gold-b)] bg-[var(--gold-dim)] text-[var(--gold)] transition group-hover:scale-110 group-hover:-rotate-3 group-hover:bg-[var(--gold-bg)] group-hover:text-[var(--gold)]">
                  {service.icon}
                </div>
                <h3 className="mb-2 font-[var(--font-serif-s)] text-[1.04rem] font-bold text-[var(--ink)]">{service.title}</h3>
                <p className="text-[0.84rem] leading-[1.74] text-[var(--ink-2)]">{service.desc}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
