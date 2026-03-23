"use client";

import { useState } from "react";
import type { ChangeEvent, FormEvent, ReactNode } from "react";
import { ContactIllustration } from "@/assets/illustrations";
import Reveal from "@/components/Reveal";
import { ArrowRight, Clock, Mail, MapPin, Phone } from "@/components/icons";

type ContactProps = {
  onNotify: (message: string) => void;
};

type ContactRowProps = {
  icon: ReactNode;
  label: string;
  value: string;
};

function ContactRow({ icon, label, value }: ContactRowProps) {
  return (
    <div className="group flex items-center gap-3 rounded-lg border border-[var(--border)] bg-white px-4 py-3 shadow-[var(--sh-sm)] transition hover:translate-x-1.5 hover:border-[var(--gold-b)] hover:shadow-[var(--sh-gold)]">
      <div className="flex h-[34px] w-[34px] items-center justify-center rounded-md border border-[var(--gold-b)] bg-[var(--gold-dim)] text-[var(--gold)] transition group-hover:scale-110 group-hover:bg-[var(--gold-lt)] group-hover:text-[var(--navy)]">
        {icon}
      </div>
      <div>
        <div className="text-[0.62rem] uppercase tracking-[0.08em] text-[var(--muted)]">{label}</div>
        <div className="text-[0.84rem] font-semibold text-[var(--ink)]">{value}</div>
      </div>
    </div>
  );
}

function ContactForm({ onNotify }: ContactProps) {
  const [form, setForm] = useState({ name: "", mobile: "", email: "", type: "", msg: "" });

  const update = (key: keyof typeof form) => (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((state) => ({ ...state, [key]: event.target.value }));
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!form.name.trim() || !form.mobile.trim()) {
      onNotify("Please enter your name and mobile number.");
      return;
    }

    onNotify("Message sent - we will respond within 2 working hours.");
    setForm({ name: "", mobile: "", email: "", type: "", msg: "" });
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[var(--border)] bg-white px-5 py-7 shadow-[var(--sh-lg)] md:px-7 md:py-8">
      <div className="absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,var(--navy),var(--gold-lt))]" />
      <h3 className="mb-1 font-[var(--font-serif-s)] text-[1.15rem] font-bold text-[var(--ink)]">Send Us a Message</h3>
      <p className="mb-6 text-[0.74rem] text-[var(--muted)]">We respond within 2 hours during business hours.</p>

      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="grid gap-3 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-[0.68rem] font-bold uppercase tracking-[0.04em] text-[var(--ink-2)]">Full Name *</label>
            <input className="w-full rounded-[5px] border border-[var(--border)] bg-[var(--page-2)] px-3 py-2.5 text-[0.85rem] text-[var(--ink)] outline-none transition focus:border-[var(--gold-b)] focus:bg-white focus:ring-3 focus:ring-[rgba(184,144,46,0.1)]" value={form.name} onChange={update("name")} placeholder="Your full name" />
          </div>
          <div>
            <label className="mb-1 block text-[0.68rem] font-bold uppercase tracking-[0.04em] text-[var(--ink-2)]">Mobile Number *</label>
            <input className="w-full rounded-[5px] border border-[var(--border)] bg-[var(--page-2)] px-3 py-2.5 text-[0.85rem] text-[var(--ink)] outline-none transition focus:border-[var(--gold-b)] focus:bg-white focus:ring-3 focus:ring-[rgba(184,144,46,0.1)]" value={form.mobile} onChange={update("mobile")} placeholder="+91 00000 00000" />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-[0.68rem] font-bold uppercase tracking-[0.04em] text-[var(--ink-2)]">Email Address</label>
          <input type="email" className="w-full rounded-[5px] border border-[var(--border)] bg-[var(--page-2)] px-3 py-2.5 text-[0.85rem] text-[var(--ink)] outline-none transition focus:border-[var(--gold-b)] focus:bg-white focus:ring-3 focus:ring-[rgba(184,144,46,0.1)]" value={form.email} onChange={update("email")} placeholder="you@email.com" />
        </div>

        <div>
          <label className="mb-1 block text-[0.68rem] font-bold uppercase tracking-[0.04em] text-[var(--ink-2)]">I Am Looking For</label>
          <select className="w-full rounded-[5px] border border-[var(--border)] bg-[var(--page-2)] px-3 py-2.5 text-[0.85rem] text-[var(--ink)] outline-none transition focus:border-[var(--gold-b)] focus:bg-white focus:ring-3 focus:ring-[rgba(184,144,46,0.1)]" value={form.type} onChange={update("type")}>
            <option value="">Select an option</option>
            <option>A Job - I am a Candidate</option>
            <option>Hiring Talent - I am an Employer</option>
            <option>Staffing Solutions</option>
            <option>Executive Search</option>
            <option>General Inquiry</option>
          </select>
        </div>

        <div>
          <label className="mb-1 block text-[0.68rem] font-bold uppercase tracking-[0.04em] text-[var(--ink-2)]">Message</label>
          <textarea className="min-h-[86px] w-full resize-y rounded-[5px] border border-[var(--border)] bg-[var(--page-2)] px-3 py-2.5 text-[0.85rem] text-[var(--ink)] outline-none transition focus:border-[var(--gold-b)] focus:bg-white focus:ring-3 focus:ring-[rgba(184,144,46,0.1)]" value={form.msg} onChange={update("msg")} placeholder="Describe your requirement briefly..." />
        </div>

        <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-[5px] bg-[var(--navy)] px-3 py-3 text-[0.88rem] font-bold tracking-[0.02em] text-white transition hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(15,30,46,0.28)]">
          Send Message
          <ArrowRight className="h-[14px] w-[14px]" />
        </button>
      </form>
    </div>
  );
}

export default function Contact({ onNotify }: ContactProps) {
  return (
    <section id="contact" className="relative overflow-hidden bg-[var(--page-2)] px-4 py-16 md:px-8 lg:px-14 lg:py-[88px]">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[240px] opacity-60">
        <ContactIllustration />
      </div>

      <div className="relative z-10 mx-auto grid max-w-[1280px] items-start gap-9 lg:grid-cols-2 lg:gap-[68px]">
        <Reveal dir="left">
          <div>
            <div className="mb-2 text-[0.68rem] font-bold uppercase tracking-[0.15em] text-[var(--gold)]">Get In Touch</div>
            <h2 className="mb-2 font-[var(--font-serif-h)] text-[clamp(1.4rem,2.2vw,2rem)] font-bold leading-[1.22] tracking-[-0.01em] text-[var(--ink)]">
              Let&apos;s Find the <span className="text-[var(--gold)]">Perfect Match</span> Together
            </h2>
            <div className="mb-4 h-[3px] w-11 rounded-sm bg-[var(--gold)]" />
            <p className="mb-6 text-[0.86rem] leading-[1.82] text-[var(--ink-2)]">
              Whether you are a job seeker or an employer seeking top-tier talent in Punjab - our HR team is ready. We personally respond within 2 working hours.
            </p>

            <div className="space-y-3">
              <ContactRow icon={<MapPin className="h-[15px] w-[15px]" />} label="Headquarters" value="Fazilka, Punjab, India" />
              <ContactRow icon={<Phone className="h-[15px] w-[15px]" />} label="Call / WhatsApp" value="+91 98765 43210" />
              <ContactRow icon={<Mail className="h-[15px] w-[15px]" />} label="Email" value="hr@jobportalpunjab.in" />
              <ContactRow icon={<Clock className="h-[15px] w-[15px]" />} label="Working Hours" value="Monday - Saturday, 9:00 AM - 7:00 PM" />
            </div>
          </div>
        </Reveal>

        <Reveal dir="right">
          <ContactForm onNotify={onNotify} />
        </Reveal>
      </div>
    </section>
  );
}
