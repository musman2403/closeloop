"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import Mechanism from "@/components/Mechanism";
import WhoItsFor from "@/components/WhoItsFor";
import Services from "@/components/Services";
import Differentiator from "@/components/Differentiator";
import Process from "@/components/Process";
import Results from "@/components/Results";
import Pricing from "@/components/Pricing";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  useScrollReveal();

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <hr className="section-divider" />
        <Problem />
        <hr className="section-divider" />
        <Mechanism />
        <hr className="section-divider" />
        <WhoItsFor />
        <hr className="section-divider" />
        <Services />
        <hr className="section-divider" />
        <Differentiator />
        <hr className="section-divider" />
        <Process />
        <hr className="section-divider" />
        <Results />
        <hr className="section-divider" />
        <Pricing />
        <hr className="section-divider" />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
