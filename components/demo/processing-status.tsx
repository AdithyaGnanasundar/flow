import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { processingMessages } from "@/lib/flow-data";
import { GlassPanel } from "@/components/ui/glass-panel";

type ProcessingStatusProps = {
  activeIndex: number;
  message: string;
};

export function ProcessingStatus({
  activeIndex,
  message,
}: ProcessingStatusProps) {
  return (
    <motion.section
      className="w-full"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.45 }}
    >
      <GlassPanel className="p-7 sm:p-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <span className="eyebrow">Step 2 · Analyzing attention patterns...</span>
            <h2 className="mt-5 text-3xl font-semibold tracking-[-0.05em] text-slate-950">
              Turning raw activity into a focus profile.
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
              Small delays make the demo feel like a real system while Flow
              reconstructs patterns from the simulated session.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/80 px-4 py-3 text-sm font-semibold text-sky-700">
            <Sparkles className="h-4 w-4" />
            AI Insights Engine
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[0.92fr_1.08fr]">
          <div className="rounded-[1.75rem] border border-white/80 bg-[linear-gradient(180deg,rgba(77,166,255,0.09)_0%,rgba(255,255,255,0.95)_100%)] p-6">
            <div className="flex items-center gap-3">
              <span className="h-3 w-3 rounded-full bg-sky-500 pulse-soft" />
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-700">
                Current pass
              </p>
            </div>
            <p className="mt-5 text-xl font-semibold tracking-[-0.03em] text-slate-950">
              {message}
            </p>
            <div className="mt-8 flex gap-2">
              {processingMessages.map((item, index) => (
                <span
                  key={item}
                  className={
                    index <= activeIndex
                      ? "h-2.5 flex-1 rounded-full bg-sky-500"
                      : "h-2.5 flex-1 rounded-full bg-slate-200"
                  }
                />
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {processingMessages.map((item, index) => (
              <motion.div
                key={item}
                className="rounded-[1.75rem] border border-white/80 bg-white/80 p-5"
                animate={{
                  y: index === activeIndex ? -4 : 0,
                  boxShadow:
                    index === activeIndex
                      ? "0 24px 70px -46px rgba(77, 166, 255, 0.95)"
                      : "0 18px 50px -44px rgba(15, 23, 42, 0.2)",
                }}
                transition={{ duration: 0.25 }}
              >
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
                  {`0${index + 1}`}
                </p>
                <p className="mt-4 text-sm leading-6 text-slate-700">{item}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </GlassPanel>
    </motion.section>
  );
}

