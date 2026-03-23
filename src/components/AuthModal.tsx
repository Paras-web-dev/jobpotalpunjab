"use client";

import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { ArrowRight, X } from "@/components/icons";

type AuthModalProps = {
  initialTab?: "login" | "signup";
  onClose: () => void;
  onNotify: (message: string) => void;
};

export default function AuthModal({ initialTab = "login", onClose, onNotify }: AuthModalProps) {
  const [tab, setTab] = useState<"login" | "signup">(initialTab);
  const [auth, setAuth] = useState({ name: "", mobile: "", email: "", pass: "" });

  const update = (key: keyof typeof auth) => (event: ChangeEvent<HTMLInputElement>) => {
    setAuth((state) => ({ ...state, [key]: event.target.value }));
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    onNotify(tab === "login" ? "Welcome back - login successful." : "Account created. Welcome to JobPortal Punjab.");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center bg-[rgba(15,30,46,0.54)] p-5" onClick={(event) => event.target === event.currentTarget && onClose()}>
      <div className="relative w-full max-w-[400px] rounded-2xl border border-[var(--border)] bg-white px-5 py-7 shadow-[var(--sh-lg)] md:px-8 md:py-9">
        <div className="absolute inset-x-0 top-0 h-1 rounded-t-2xl bg-[linear-gradient(90deg,var(--navy),var(--gold-lt))]" />
        <button onClick={onClose} aria-label="Close" className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--page-2)] text-[var(--muted)] transition hover:rotate-90 hover:bg-[var(--page-3)] hover:text-[var(--ink)]">
          <X className="h-3.5 w-3.5" />
        </button>

        <h3 className="mb-1 font-[var(--font-serif-s)] text-[1.32rem] font-bold text-[var(--ink)]">{tab === "login" ? "Welcome Back" : "Create Account"}</h3>
        <p className="mb-5 text-[0.78rem] text-[var(--muted)]">{tab === "login" ? "Sign in to your dashboard" : "Join JobPortal Punjab for free"}</p>

        <div className="mb-5 flex overflow-hidden rounded-md border border-[var(--border)]">
          <button onClick={() => setTab("login")} className={`flex-1 px-3 py-2.5 text-[0.84rem] font-bold ${tab === "login" ? "bg-[var(--gold-dim)] text-[var(--gold)]" : "text-[var(--muted)]"}`}>
            Log In
          </button>
          <button onClick={() => setTab("signup")} className={`flex-1 px-3 py-2.5 text-[0.84rem] font-bold ${tab === "signup" ? "bg-[var(--gold-dim)] text-[var(--gold)]" : "text-[var(--muted)]"}`}>
            Sign Up
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          {tab === "signup" && (
            <div className="grid gap-3 md:grid-cols-2">
              <div>
                <label className="mb-1 block text-[0.72rem] font-bold tracking-[0.04em] text-[var(--ink-2)]">Full Name</label>
                <input className="w-full rounded-[5px] border border-[var(--border)] bg-[var(--page-2)] px-3 py-2.5 text-[0.87rem]" value={auth.name} onChange={update("name")} placeholder="Your name" />
              </div>
              <div>
                <label className="mb-1 block text-[0.72rem] font-bold tracking-[0.04em] text-[var(--ink-2)]">Mobile</label>
                <input className="w-full rounded-[5px] border border-[var(--border)] bg-[var(--page-2)] px-3 py-2.5 text-[0.87rem]" value={auth.mobile} onChange={update("mobile")} placeholder="+91 00000 00000" />
              </div>
            </div>
          )}

          <div>
            <label className="mb-1 block text-[0.72rem] font-bold tracking-[0.04em] text-[var(--ink-2)]">Email Address</label>
            <input type="email" className="w-full rounded-[5px] border border-[var(--border)] bg-[var(--page-2)] px-3 py-2.5 text-[0.87rem]" value={auth.email} onChange={update("email")} placeholder="you@email.com" />
          </div>

          <div>
            <label className="mb-1 block text-[0.72rem] font-bold tracking-[0.04em] text-[var(--ink-2)]">Password</label>
            <input type="password" className="w-full rounded-[5px] border border-[var(--border)] bg-[var(--page-2)] px-3 py-2.5 text-[0.87rem]" value={auth.pass} onChange={update("pass")} placeholder="Enter password" />
          </div>

          <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-[5px] bg-[var(--navy)] px-3 py-3 text-[0.9rem] font-bold tracking-[0.02em] text-white transition hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(15,30,46,0.28)]">
            {tab === "login" ? "Log In" : "Create Account"}
            <ArrowRight className="h-[15px] w-[15px]" />
          </button>
        </form>

        <div className="my-4 flex items-center gap-2.5">
          <div className="h-px flex-1 bg-[var(--border)]" />
          <span className="text-[0.7rem] text-[var(--muted)]">or continue with</span>
          <div className="h-px flex-1 bg-[var(--border)]" />
        </div>

        <div className="flex gap-2.5">
          <button className="flex-1 rounded-[5px] border border-[var(--border)] bg-[var(--page-2)] px-3 py-2.5 text-[0.8rem] font-semibold text-[var(--ink-2)] transition hover:border-[var(--gold-b)] hover:bg-[var(--gold-dim)] hover:text-[var(--gold)]">Google</button>
          <button className="flex-1 rounded-[5px] border border-[var(--border)] bg-[var(--page-2)] px-3 py-2.5 text-[0.8rem] font-semibold text-[var(--ink-2)] transition hover:border-[var(--gold-b)] hover:bg-[var(--gold-dim)] hover:text-[var(--gold)]">LinkedIn</button>
        </div>
      </div>
    </div>
  );
}
