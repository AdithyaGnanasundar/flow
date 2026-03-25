import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { GlassPanel } from "@/components/ui/glass-panel";
import { PrimaryButton } from "@/components/ui/primary-button";
import { SectionHeading } from "@/components/ui/section-heading";

const traditionalRows = [
  "Counts time on task",
  "Treats all minutes as equal",
  "Shows streaks and totals",
  "Misses switch-heavy behavior",
];

const flowRows = [
  "Maps actual attention states",
  "Separates deep focus from fragmentation",
  "Surfaces behavioral patterns over time",
  "Generates AI-style recommendations",
];

export function DifferenceSection() {
  return (
    <section id="difference" className="container-shell pt-28">
      <div className="grid gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:items-end">
        <SectionHeading
          eyebrow="Why It&apos;s Different"
          title="Traditional tools record your time. Flow interprets your attention."
          description="Instead of rewarding presence alone, Flow helps users understand how focus actually behaves inside a session."
          className="max-w-2xl"
        />

        <motion.div
          className="rounded-[2rem] border border-white/70 bg-white/75 p-6 shadow-[0_30px_90px_-50px_rgba(77,166,255,0.7)] backdrop-blur-xl"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sm leading-7 text-slate-600">
            This demo is intentionally built like a polished SaaS product: clear
            hierarchy, realistic transitions, and analytics surfaces that feel
            believable enough to demo to real users or investors.
          </p>
        </motion.div>
      </div>

      <div className="mt-12 grid gap-6 xl:grid-cols-[0.95fr_0.1fr_0.95fr] xl:items-center">
        <GlassPanel className="p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
            Traditional tools
          </p>
          <h3 className="mt-4 text-2xl font-semibold tracking-[-0.04em] text-slate-950">
            Built around duration.
          </h3>
          <div className="mt-8 space-y-4">
            {traditionalRows.map((row, index) => (
              <motion.div
                key={row}
                className="flex items-start gap-3 rounded-[1.5rem] border border-slate-100 bg-slate-50/80 px-4 py-4 text-sm text-slate-600"
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
              >
                <span className="mt-1 h-2.5 w-2.5 rounded-full bg-slate-300" />
                <span>{row}</span>
              </motion.div>
            ))}
          </div>
        </GlassPanel>

        <div className="hidden justify-center xl:flex">
          <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/70 bg-white/80 text-sky-700 shadow-[0_24px_60px_-38px_rgba(34,122,232,0.9)] backdrop-blur-xl">
            <ArrowRight className="h-6 w-6" />
          </div>
        </div>

        <GlassPanel className="p-8">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-[1.25rem] bg-sky-100 text-sky-700">
              <Sparkles className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-sky-700">
                Flow
              </p>
              <h3 className="mt-1 text-2xl font-semibold tracking-[-0.04em] text-slate-950">
                Built around attention behavior.
              </h3>
            </div>
          </div>

          <div className="mt-8 space-y-4">
            {flowRows.map((row, index) => (
              <motion.div
                key={row}
                className="flex items-start gap-3 rounded-[1.5rem] border border-sky-100 bg-[linear-gradient(180deg,rgba(77,166,255,0.08)_0%,rgba(255,255,255,0.95)_100%)] px-4 py-4 text-sm text-slate-700"
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
              >
                <span className="mt-1 h-2.5 w-2.5 rounded-full bg-sky-500" />
                <span>{row}</span>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 rounded-[1.75rem] border border-sky-100 bg-sky-50/70 p-5">
            <p className="text-sm leading-7 text-slate-700">
              Flow answers a richer question: not just whether a study session
              happened, but how focus changed while it was happening.
            </p>
          </div>
        </GlassPanel>
      </div>

      <div className="mt-10">
        <GlassPanel className="overflow-hidden p-8 sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-sky-700">
                Product loop
              </p>
              <h3 className="mt-4 text-3xl font-semibold tracking-[-0.05em] text-slate-950 sm:text-4xl">
                Record a session, analyze the patterns, then coach the next block.
              </h3>
              <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
                The demo below takes that exact loop and turns it into a believable
                product experience.
              </p>
            </div>
            <PrimaryButton href="/demo" icon={<ArrowRight className="h-4 w-4" />}>
              Launch Demo
            </PrimaryButton>
          </div>
        </GlassPanel>
      </div>
    </section>
  );
}

