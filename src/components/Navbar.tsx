"use client";

import { useEffect, useState } from "react";
import Logo from "@/components/Logo";
import { ChevronRight } from "@/components/icons";
import { navLinks } from "@/data/sitedata";

type NavbarProps = {
  onLogin: () => void;
  onSignup: () => void;
};

export default function Navbar({ onLogin, onSignup }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setRevealed(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      if (window.scrollY > 20) setMenuOpen(false);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 50);
  };

  return (
    <>
      <nav className={`reveal slow up ${revealed ? "vis" : ""} fixed inset-x-0 top-0 z-50 flex h-[66px] items-center justify-between border-b border-[var(--border)] bg-[rgba(254,252,248,0.97)] px-4 shadow-[var(--sh-sm)] transition-shadow md:px-7 xl:px-14 ${scrolled ? "shadow-[0_4px_20px_rgba(28,43,58,0.12)]" : ""}`}>
        <a href="#" className="flex items-center gap-2.5 no-underline">
          <Logo width={46} height={46} className="transition-transform duration-300 hover:scale-110 hover:-rotate-6" />
          <span className="font-[var(--font-serif-h)] text-[1.12rem] font-bold tracking-[0.01em] text-[var(--ink)]">
            JobPortal <b className="text-[var(--gold)]">Punjab</b>
          </span>
        </a>

        <ul className="hidden list-none gap-6 lg:flex">
          {navLinks.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(id);
                }}
                className="relative pb-0.5 text-[0.85rem] font-semibold text-[var(--ink-2)] transition-colors after:absolute after:-bottom-0.5 after:left-0 after:h-0.5 after:w-0 after:rounded-sm after:bg-[var(--gold)] after:transition-[width] hover:text-[var(--gold)] hover:after:w-full"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden gap-2 lg:flex">
          <button onClick={onLogin} className="rounded-[5px] border border-[var(--gold-b)] px-5 py-2 text-[0.82rem] font-bold tracking-[0.02em] text-[var(--gold)] transition hover:-translate-y-px hover:bg-[var(--gold-dim)]">
            Log In
          </button>
          <button onClick={onSignup} className="rounded-[5px] bg-[var(--navy)] px-5 py-2 text-[0.82rem] font-bold tracking-[0.02em] text-white transition hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(15,30,46,0.28)]">
            Sign Up Free
          </button>
        </div>

        <button
          className="flex h-9 w-9 flex-col justify-center gap-1.5 p-1 lg:hidden"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <span className={`block h-0.5 rounded bg-[var(--ink)] transition ${menuOpen ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`block h-0.5 w-2/3 rounded bg-[var(--ink)] transition ${menuOpen ? "w-0 opacity-0" : ""}`} />
          <span className={`block h-0.5 rounded bg-[var(--ink)] transition ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </nav>

      <div className={`fixed inset-x-0 top-[62px] z-40 flex flex-col gap-0 border-b border-[var(--border)] bg-[rgba(254,252,248,0.98)] px-6 pb-6 pt-5 shadow-[0_8px_32px_rgba(28,43,58,0.1)] transition-transform lg:hidden ${menuOpen ? "translate-y-0" : "-translate-y-[110%]"}`}>
        {navLinks.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            onClick={(e) => {
              e.preventDefault();
              scrollTo(id);
            }}
            className="flex items-center justify-between border-b border-[var(--border)] py-3 text-[0.95rem] font-semibold text-[var(--ink-2)] transition hover:pl-1.5 hover:text-[var(--gold)]"
          >
            {label} <ChevronRight className="h-3.5 w-3.5" />
          </a>
        ))}
        <div className="mt-4 flex gap-2.5">
          <button onClick={() => { setMenuOpen(false); onLogin(); }} className="flex-1 rounded-md border border-[var(--gold-b)] px-3 py-2.5 text-[0.88rem] font-bold text-[var(--gold)]">
            Log In
          </button>
          <button onClick={() => { setMenuOpen(false); onSignup(); }} className="flex-1 rounded-md bg-[var(--navy)] px-3 py-2.5 text-[0.88rem] font-bold text-white">
            Sign Up Free
          </button>
        </div>
      </div>
    </>
  );
}
