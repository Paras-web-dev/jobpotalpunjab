import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import { Quote, Star } from "@/components/icons";
import { testimonials } from "@/data/sitedata";

function TestimonialCard({ testimonial }: { testimonial: (typeof testimonials)[number] }) {
  return (
    <article className="group w-[330px] flex-shrink-0 whitespace-normal rounded-xl border border-[var(--border)] bg-white px-5 py-6 shadow-[var(--sh-sm)] transition hover:-translate-y-1 hover:border-[var(--gold-b)] hover:shadow-[var(--sh-gold)] md:w-[280px]">
      <div className="mb-2 text-[var(--gold-lt)] opacity-45"><Quote className="h-[18px] w-[18px]" /></div>
      <div className="mb-2 flex gap-0.5 text-[var(--gold)]">
        {[1, 2, 3, 4, 5].map((n) => <Star key={n} className="h-3 w-3" />)}
      </div>
      <p className="mb-4 break-words font-[var(--font-serif-s)] text-[0.82rem] leading-[1.8] text-[var(--ink-2)]">{testimonial.text}</p>
      <div className="flex items-center gap-2.5">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[linear-gradient(135deg,var(--navy-2),var(--navy))] font-[var(--font-serif-s)] text-[0.76rem] font-bold text-[var(--gold-lt)] transition group-hover:scale-110">
          {testimonial.init}
        </div>
        <div>
          <div className="text-[0.82rem] font-bold text-[var(--ink)]">{testimonial.name}</div>
          <div className="text-[0.67rem] text-[var(--muted)]">{testimonial.pos}</div>
        </div>
      </div>
    </article>
  );
}

export default function Testimonials() {
  const loop = [...testimonials, ...testimonials];

  return (
    <section className="bg-[var(--page-2)] px-4 pb-14 pt-16 md:px-8 lg:px-14 lg:pt-[88px]">
      <div className="mx-auto max-w-[1280px]">
        <Reveal>
          <SectionHeader
            centered
            label="Client Testimonials"
            title={<>Trusted by <span className="text-[var(--gold)]">Thousands Across Punjab</span></>}
            subtitle="Real results from real clients - hover any card to pause."
          />
        </Reveal>

        <div className="overflow-hidden py-1.5">
          <div className="testi-track flex gap-[22px] whitespace-nowrap">
            {loop.map((testimonial, i) => (
              <TestimonialCard key={`${testimonial.name}-${i}`} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
