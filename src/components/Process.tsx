import ScrollStack, { ScrollStackItem } from "./ScrollStack";
import SectionHeader from "@/components/SectionHeader";
import { steps } from "@/data/sitedata";
import { Check, Clock, FileText, Search } from "@/components/icons";

function StepTitleIcon({ step }: { step: string }) {
  const baseIconClass = "relative z-[2] h-3.5 w-3.5 text-[var(--gold)] transition-all duration-300";
  const effectClass =
    step === "01"
      ? "group-hover/process-card:-translate-y-0.5 group-hover/process-card:rotate-3"
      : step === "02"
      ? "group-hover/process-card:scale-110 group-hover/process-card:rotate-12"
      : step === "03"
      ? "group-hover/process-card:rotate-[18deg] group-hover/process-card:scale-105"
      : "group-hover/process-card:-translate-y-0.5 group-hover/process-card:scale-110";

  return (
    <span className="relative inline-flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[var(--gold-b)] bg-[var(--gold-dim)] shadow-[inset_0_1px_0_rgba(255,255,255,0.65)]">
      <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(38,100,235,0.28)_0%,rgba(38,100,235,0)_72%)] opacity-0 transition-opacity duration-300 group-hover/process-card:opacity-100" />
      <span className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 rounded-full bg-[var(--gold)]/70 opacity-0 transition-all duration-300 group-hover/process-card:opacity-100 group-hover/process-card:scale-110" />
      {step === "01" && <FileText className={`${baseIconClass} ${effectClass}`} />}
      {step === "02" && <Search className={`${baseIconClass} ${effectClass}`} />}
      {step === "03" && <Clock className={`${baseIconClass} ${effectClass}`} />}
      {step === "04" && <Check className={`${baseIconClass} ${effectClass}`} />}
    </span>
  );
}

export default function Process() {
  return (
    <section id="process" className="bg-[var(--page)] px-4 py-16 md:px-8 lg:px-14 lg:py-[88px]">
      <div className="mx-auto max-w-[1280px]">
        <SectionHeader
          centered
          label="How It Works"
          title={<>Simple. <span className="text-[var(--gold)]">Fast. Effective.</span></>}
          subtitle="Our streamlined four-step process ensures you get results without unnecessary delays or complexity."
        />

        <div className="overflow-hidden rounded-2xl border border-[var(--border-page)] bg-[var(--page)] p-2 md:p-3">
          <ScrollStack
            className="h-auto"
            itemDistance={80}
            itemScale={0.04}
            itemStackDistance={24}
            stackPosition="18%"
            scaleEndPosition="8%"
            baseScale={0.86}
            rotationAmount={0}
            blurAmount={0}
            useWindowScroll
          >
            {steps.map((step) => (
              <ScrollStackItem
                key={step.n}
                itemClassName="group/process-card border border-[var(--border)] bg-white text-[var(--ink)]"
              >
                <div className="grid h-full grid-cols-1 gap-6">
                  <div className="flex flex-col justify-between">
                    <div>
                      <span className="inline-flex rounded-full bg-[var(--gold-dim)] px-3 py-1 text-[0.7rem] font-bold tracking-[0.08em] text-[var(--gold)]">
                        STEP {step.n}
                      </span>
                      <h3 className="mt-4 flex items-center gap-2 font-[var(--font-serif-h)] text-[clamp(1.5rem,2.4vw,2.2rem)] leading-tight text-[var(--ink)]">
                        <StepTitleIcon step={step.n} />
                        <span>{step.title}</span>
                      </h3>
                    </div>
                    <p className="max-w-[38rem] text-[0.98rem] leading-8 text-[var(--ink-2)]">
                      {step.desc}
                    </p>
                  </div>
                </div>
              </ScrollStackItem>
            ))}
          </ScrollStack>
        </div>
      </div>
    </section>
  );
}
