"use client";

import { motion } from "framer-motion";
import { Brand } from "@/components/brand";
import { DifferenceSection } from "./difference-section";
import { FeaturesSection } from "./features-section";
import { FinalCta } from "./final-cta";
import { HeroSection } from "./hero-section";
import { Navbar } from "./navbar";

export function LandingPage() {
  return (
    <main className="relative pb-20">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <DifferenceSection />
      <FinalCta />

      <footer className="container-shell pt-20">
        <motion.div
          className="flex flex-col gap-4 border-t border-white/70 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.7 }}
          transition={{ duration: 0.5 }}
        >
          <Brand />
          <p>
            Flow.ai demo concept. Designed to visualize attention, not just time.
          </p>
        </motion.div>
      </footer>
    </main>
  );
}
