import Logo from "@/components/Logo";
import { Facebook, Instagram, LinkedIn, Twitter } from "@/components/icons";

const seekerLinks = ["Browse All Jobs", "Upload Resume", "Career Advice", "Salary Guide", "Interview Tips", "Free Registration"];
const employerLinks = ["Post a Job", "Search Candidates", "Bulk Hiring", "Executive Search", "HR Consulting", "View Plans"];
const companyLinks = ["About Us", "Our HR Team", "Success Stories", "Blog & News", "Privacy Policy", "Contact Us"];
const socials = [
  { name: "Facebook", icon: Facebook },
  { name: "LinkedIn", icon: LinkedIn },
  { name: "Twitter", icon: Twitter },
  { name: "Instagram", icon: Instagram },
];

function LinkColumn({ heading, links }: { heading: string; links: string[] }) {
  return (
    <div>
      <h5 className="mb-4 text-[0.64rem] font-bold uppercase tracking-[0.14em] text-[var(--gold-lt)]">{heading}</h5>
      <ul className="space-y-2.5">
        {links.map((link) => (
          <li key={link}>
            <a href="#" className="text-[0.76rem] text-[rgba(255,255,255,.6)] transition hover:text-[var(--gold-lt)]">
              {link}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[var(--navy)] px-4 pb-6 pt-14 [--para-ink:rgba(255,255,255,.88)] md:px-8 lg:px-14">
      <div className="mx-auto mb-10 grid max-w-[1280px] gap-9 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] lg:gap-12">
        <div>
          <div className="mb-3 flex items-center gap-2.5">
            <Logo width={34} height={34} className="transition-transform duration-300 hover:scale-110 hover:-rotate-6" />
            <span className="font-[var(--font-serif-s)] text-[0.94rem] font-bold text-[rgba(255,255,255,.88)]">JobPortal <b className="text-[var(--gold-lt)]">Punjab</b></span>
          </div>
          <p className="mb-5 max-w-[264px] text-[0.78rem] leading-[1.78] text-white">
            Punjab&apos;s most trusted recruitment consultancy - connecting skilled professionals with leading employers statewide since 2018. Headquartered in Fazilka, serving all of Punjab.
          </p>
          <div className="flex gap-2">
            {socials.map((social) => (
              <a
                key={social.name}
                href="#"
                aria-label={social.name}
                className="flex h-8 w-8 items-center justify-center rounded-md border border-[rgba(255,255,255,.14)] bg-[rgba(255,255,255,.04)] text-[rgba(255,255,255,.46)] transition hover:-translate-y-1 hover:border-[var(--gold-b)] hover:bg-[var(--gold-dim)] hover:text-[var(--gold-lt)]"
              >
                <social.icon className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </div>

        <LinkColumn heading="Job Seekers" links={seekerLinks} />
        <LinkColumn heading="Employers" links={employerLinks} />
        <LinkColumn heading="Company" links={companyLinks} />
      </div>

      <div className="mx-auto flex max-w-[1280px] flex-col justify-between gap-2 border-t border-[rgba(255,255,255,.12)] pt-4 text-[0.72rem] text-[rgba(255,255,255,.88)] md:flex-row">
        <p className="text-white">
          &copy; 2025 <span className="text-[var(--gold-lt)]">JobPortal Punjab</span>. All rights reserved. Fazilka, Punjab, India.
        </p>
        <p className="text-white">
          Built with dedication for <span className="text-[var(--gold-lt)]">Punjab&apos;s workforce</span>
        </p>
      </div>
    </footer>
  );
}
