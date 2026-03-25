import { motion } from "framer-motion";
import { metrics } from "@/lib/flow-data";
import { GlassPanel } from "@/components/ui/glass-panel";
import { AnimatedCounter } from "@/components/ui/animated-counter";

function formatMetric(
  value: number,
  mode: (typeof metrics)[number]["display"],
) {
  if (mode === "count") {
    return Math.round(value).toString();
  }

  if (mode === "minutes") {
    return `${Math.round(value / 60)} min`;
  }

  const minutes = Math.floor(value / 60);
  const seconds = Math.round(value % 60);

  if (seconds === 0) {
    return `${minutes}m`;
  }

  return `${minutes}m ${seconds}s`;
}

export function MetricsDashboard() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.06 }}
    >
      <div className="mb-6">
        <span className="eyebrow">Step 3 · Metrics Dashboard</span>
        <h2 className="mt-5 text-3xl font-semibold tracking-[-0.05em] text-slate-950">
          High-signal metrics, not generic productivity totals.
        </h2>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric, index) => (
          <motion.div
            key={metric.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 + index * 0.06 }}
          >
            <GlassPanel className="h-full p-6">
              <div className="h-1.5 w-16 rounded-full bg-[linear-gradient(90deg,#4DA6FF_0%,#227AE8_100%)]" />
              <p className="mt-5 text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
                {metric.label}
              </p>
              <div className="mt-5 text-4xl font-semibold tracking-[-0.05em] text-slate-950">
                <AnimatedCounter
                  value={metric.value}
                  formatter={(value) => formatMetric(value, metric.display)}
                />
              </div>
              <p className="mt-4 text-sm leading-7 text-slate-600">{metric.tone}</p>
            </GlassPanel>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}

