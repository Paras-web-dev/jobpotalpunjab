"use client";

import { useState } from "react";
import About from "@/components/About";
import AuthModal from "@/components/AuthModal";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Industries from "@/components/Industries";
import Navbar from "@/components/Navbar";
import Process from "@/components/Process";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import Toast from "@/components/Toast";

export default function HomeClient() {
  const [modal, setModal] = useState<null | "login" | "signup">(null);
  const [toast, setToast] = useState<string | null>(null);

  const notify = (message: string) => {
    setToast(message);
    setTimeout(() => setToast(null), 3400);
  };

  const goContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <Navbar onLogin={() => setModal("login")} onSignup={() => setModal("signup")} />

      <main className="bg-[var(--page)] pt-[66px]">
        <div className="space-y-0">
          <Hero onFindJobs={() => setModal("signup")} onHireTalent={goContact} onConnectHR={goContact} />
          <Services />
          <About />
          <Industries />
          <Process />
          <Testimonials />
          <Contact onNotify={notify} />
        </div>
      </main>

      <Footer />

      {modal && <AuthModal initialTab={modal} onClose={() => setModal(null)} onNotify={notify} />}
      <Toast message={toast} />
    </>
  );
}