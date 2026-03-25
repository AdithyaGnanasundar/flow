import { motion } from "framer-motion";
import { ArrowRight, BarChart3, Clock3, Sparkles } from "lucide-react";
import { GlassPanel } from "@/components/ui/glass-panel";

const bars = [64, 78, 92, 54, 84, 96, 58, 28, 74, 88, 42, 67];

export function HeroPreview() {
  return (
    <div className="relative mx-auto w-full max-w-xl">
      <motion.div
        className="absolute -left-8 top-20 hidden rounded-3xl border border-white/75 bg-white/90 p-4 shadow-[0_25px_70px_-35px_rgba(77,166,255,0.85)] backdrop-blur-xl sm:block"
        initial={{ opacity: 0, x: -18 }}
        animate={{ opacity: 1, x: 0, y: [0, -10, 0] }}
        transition={{ duration: 0.8, y: { duration: 6, repeat: Infinity } }}
      >
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-100 text-sky-700">
            <BarChart3 className="h-5 w-5" />
          </span>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-700">
              Switch detected
            </p>
            <p className="mt-1 text-sm text-slate-600">47 tab transitions modeled</p>
          </div>
        </div>
      </motion.div>

      <motion.div
        className="absolute -right-4 bottom-14 hidden max-w-[16rem] rounded-3xl border border-white/75 bg-white/90 p-4 shadow-[0_25px_70px_-35px_rgba(34,122,232,0.85)] backdrop-blur-xl sm:block"
        initial={{ opacity: 0, x: 18 }}
        animate={{ opacity: 1, x: 0, y: [0, 10, 0] }}
        transition={{
          duration: 0.85,
          delay: 0.15,
          y: { duration: 6.4, repeat: Infinity },
        }}
      >
        <div className="flex items-center gap-2 text-sky-700">
          <Sparkles className="h-4 w-4" />
          <p className="text-xs font-semibold uppercase tracking-[0.2em]">
            AI insight
          </p>
        </div>
        <p className="mt-3 text-sm leading-6 text-slate-700">
          Deep focus holds longest when the workspace stays narrow and note-driven.
        </p>
      </motion.div>

      <GlassPanel className="soft-grid shine-sweep p-6 sm:p-8">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-slate-500">Live attention mirror</p>
            <h3 className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-slate-950">
              One session, mapped like a product dashboard.
            </h3>
          </div>
          <div className="hidden items-center gap-2 rounded-full border border-sky-200 bg-white/80 px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-sky-700 sm:inline-flex">
            <span className="h-2 w-2 rounded-full bg-sky-500 pulse-soft" />
            Session synced
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-[1.08fr_0.92fr]">
          <div className="rounded-[1.75rem] border border-white/80 bg-[linear-gradient(180deg,rgba(255,255,255,0.88)_0%,rgba(234,245,255,0.92)_100%)] p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
              Attention score
            </p>
            <div className="mt-3 flex items-end gap-3">
              <span className="font-display text-6xl font-semibold leading-none text-slate-950">
                84
              </span>
              <span className="pb-2 text-lg font-semibold text-sky-700">/100</span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-6 text-slate-600">
              Flow doesn&apos;t just total minutes. It reconstructs how focus rises,
              fragments, and recovers.
            </p>
          </div>

          <div className="space-y-4">
            <div className="rounded-[1.75rem] border border-white/80 bg-white/80 p-5">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-100 text-sky-700">
                  <Clock3 className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-slate-950">
                    60 minutes compressed to 24 seconds
                  </p>
                  <p className="mt-1 text-sm text-slate-600">
                    Every state change still feels legible and real.
                  </p>
                </div>
              </div>
            </div>
            <div className="rounded-[1.75rem] border border-white/80 bg-white/80 p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                Behavioral summary
              </p>
              <div className="mt-4 flex items-center justify-between text-sm text-slate-600">
                <span>Longest focus streak</span>
                <span className="font-semibold text-slate-950">6m 12s</span>
              </div>
              <div className="mt-3 flex items-center justify-between text-sm text-slate-600">
                <span>Distraction time</span>
                <span className="font-semibold text-slate-950">22 min</span>
              </div>
              <div className="mt-3 flex items-center justify-between text-sm text-slate-600">
                <span>Recommendation score</span>
                <span className="font-semibold text-sky-700">High confidence</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-[1.75rem] border border-white/80 bg-[linear-gradient(180deg,rgba(14,116,255,0.06)_0%,rgba(255,255,255,0.92)_100%)] p-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-700">
                Attention timeline
              </p>
              <p className="mt-2 text-sm text-slate-600">
                Focus intensity climbs early, then breaks around switch-heavy moments.
              </p>
            </div>
            <span className="hidden items-center gap-2 rounded-full bg-white/80 px-3 py-2 text-xs font-semibold text-slate-600 sm:inline-flex">
              Explore demo
              <ArrowRight className="h-4 w-4" />
            </span>
          </div>

          <div className="mt-6 grid h-36 grid-cols-12 items-end gap-2">
            {bars.map((height, index) => (
              <motion.div
                key={`${height}-${index}`}
                className="rounded-full bg-[linear-gradient(180deg,#4DA6FF_0%,#DCEEFF_100%)]"
                initial={{ height: 32 }}
                animate={{ height: `${height}%` }}
                transition={{
                  duration: 0.9,
                  delay: index * 0.04,
                  repeat: Infinity,
                  repeatType: "mirror",
                  repeatDelay: 1.8,
                }}
              />
            ))}
          </div>
        </div>
      </GlassPanel>
    </div>
  );
}

