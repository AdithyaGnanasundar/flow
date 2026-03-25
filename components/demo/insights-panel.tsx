import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { insights, recommendation } from "@/lib/flow-data";
import { GlassPanel } from "@/components/ui/glass-panel";
import { PrimaryButton } from "@/components/ui/primary-button";

export function InsightsPanel() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.12 }}
    >
      <GlassPanel className="p-7 sm:p-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="eyebrow">Step 4 · AI Insights Panel</span>
            <h2 className="mt-5 text-3xl font-semibold tracking-[-0.05em] text-slate-950">
              Product-style insights that feel generated, not hard-coded.
            </h2>
            <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">
              Flow translates behavior into observations users can actually act on,
              then closes the loop with a focused recommendation.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/80 px-4 py-3 text-sm font-semibold text-sky-700">
            <Sparkles className="h-4 w-4" />
            Confidence 91%
          </div>
        </div>

        <div className="mt-8 grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-4">
            {insights.map((insight, index) => (
              <motion.div
                key={insight.title}
                className="rounded-[1.75rem] border border-white/80 bg-white/80 p-5"
                initial={{ opacity: 0, x: -14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.18 + index * 0.06 }}
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[1rem] bg-sky-100 text-sm font-semibold text-sky-700">
                    {`0${index + 1}`}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold tracking-[-0.03em] text-slate-950">
                      {insight.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      {insight.detail}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="relative overflow-hidden rounded-[2rem] border border-sky-100 bg-[linear-gradient(160deg,rgba(77,166,255,0.16)_0%,rgba(255,255,255,0.95)_45%,rgba(220,238,255,0.95)_100%)] p-6 shadow-[0_28px_80px_-52px_rgba(34,122,232,0.95)]"
            initial={{ opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: 0.18 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-sky-700">
              <Sparkles className="h-3.5 w-3.5" />
              Recommended next move
            </div>
            <p className="mt-6 text-2xl font-semibold tracking-[-0.04em] text-slate-950 sm:text-3xl">
              {recommendation}
            </p>
            <div className="mt-8 rounded-[1.6rem] border border-white/80 bg-white/90 p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
                Behavioral signature
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {["Fast starter", "Video drift", "Switch rebound"].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-sky-100 bg-sky-50/70 px-3 py-2 text-sm font-medium text-slate-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <p className="mt-5 text-sm leading-7 text-slate-600">
                Flow would use this profile to shape the next session, not just
                summarize the last one.
              </p>
            </div>

            <div className="mt-6">
              <PrimaryButton href="/" secondary icon={<ArrowRight className="h-4 w-4" />}>
                Back to landing page
              </PrimaryButton>
            </div>
          </motion.div>
        </div>
      </GlassPanel>
    </motion.section>
  );
}
