import { motion } from "framer-motion";
import { ArrowRight, Play, Sparkles } from "lucide-react";
import { PrimaryButton } from "@/components/ui/primary-button";
import { HeroPreview } from "./hero-preview";

const proofPoints = [
  "Attention phases visualized",
  "AI-style focus insights",
  "Realistic study-session simulation",
];

export function HeroSection() {
  return (
    <section className="container-shell relative pt-14 sm:pt-20">
      <div className="pointer-events-none absolute -left-12 top-20 h-48 w-48 rounded-full bg-sky-200/50 blur-3xl orb" />
      <div className="pointer-events-none absolute right-0 top-8 h-64 w-64 rounded-full bg-cyan-200/45 blur-3xl orb" />

      <div className="grid items-center gap-14 lg:grid-cols-[1fr_0.95fr]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="eyebrow">
            <Sparkles className="h-3.5 w-3.5" />
            AI Attention Mirror
          </span>

          <h1 className="mt-8 max-w-3xl text-5xl font-semibold tracking-[-0.06em] text-slate-950 sm:text-6xl lg:text-7xl">
            We don&apos;t track time. We track how you focus.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">
            Flow analyzes your attention behavior and shows you how you actually
            study, from deep focus streaks to the moments where your attention
            starts to slip.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <PrimaryButton href="/demo" icon={<ArrowRight className="h-4 w-4" />}>
              Try Demo
            </PrimaryButton>
            <PrimaryButton
              href="#features"
              secondary
              icon={<Play className="h-4 w-4" />}
            >
              Explore Features
            </PrimaryButton>
          </div>

          <div className="mt-10 grid gap-3 sm:grid-cols-3">
            {proofPoints.map((item, index) => (
              <motion.div
                key={item}
                className="rounded-[1.5rem] border border-white/75 bg-white/80 px-4 py-4 text-sm font-medium text-slate-700 shadow-[0_24px_60px_-40px_rgba(77,166,255,0.55)] backdrop-blur-xl"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.18 + index * 0.08 }}
              >
                {item}
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.1 }}
        >
          <HeroPreview />
        </motion.div>
      </div>
    </section>
  );
}
