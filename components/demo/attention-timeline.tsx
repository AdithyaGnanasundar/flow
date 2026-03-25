import {
  Area,
  Bar,
  CartesianGrid,
  ComposedChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { motion } from "framer-motion";
import { attentionTimeline, type TimelinePoint } from "@/lib/flow-data";
import { GlassPanel } from "@/components/ui/glass-panel";

type TimelineTooltipProps = {
  active?: boolean;
  payload?: Array<{
    value: number;
    dataKey: string;
    payload: TimelinePoint;
  }>;
  label?: string;
};

function TimelineTooltip({
  active,
  payload,
  label,
}: TimelineTooltipProps) {
  if (!active || !payload?.length) {
    return null;
  }

  const point = payload[0]?.payload;
  if (!point) {
    return null;
  }
  const focusValue = payload.find((entry) => entry.dataKey === "focusScore")?.value;
  const switchValue = payload.find(
    (entry) => entry.dataKey === "switchIntensity",
  )?.value;

  return (
    <div className="rounded-[1.4rem] border border-white/80 bg-white/95 p-4 shadow-[0_24px_60px_-38px_rgba(15,23,42,0.28)] backdrop-blur-xl">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
        {label}
      </p>
      <p className="mt-2 text-sm font-semibold text-slate-950">{point.state}</p>
      <p className="mt-1 text-sm text-slate-600">{point.zone}</p>
      <div className="mt-4 space-y-2 text-sm text-slate-700">
        <div className="flex items-center justify-between gap-6">
          <span>Focus score</span>
          <span className="font-semibold text-slate-950">{focusValue}%</span>
        </div>
        <div className="flex items-center justify-between gap-6">
          <span>Switch intensity</span>
          <span className="font-semibold text-slate-950">{switchValue}</span>
        </div>
      </div>
    </div>
  );
}

export function AttentionTimeline() {
  const peakFocus = Math.max(...attentionTimeline.map((point) => point.focusScore));
  const peakSwitches = Math.max(
    ...attentionTimeline.map((point) => point.switchIntensity),
  );

  return (
    <motion.section
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55 }}
    >
      <GlassPanel className="p-7 sm:p-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="eyebrow">Step 2 · Attention Timeline</span>
            <h2 className="mt-5 text-3xl font-semibold tracking-[-0.05em] text-slate-950">
              Attention rises, breaks, and recovers across the session.
            </h2>
            <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">
              The area shows overall focus quality. The bars reveal where task
              switching is most aggressive.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <div className="rounded-full border border-white/80 bg-white/80 px-4 py-3 text-sm text-slate-600">
              Peak focus <span className="font-semibold text-slate-950">{peakFocus}%</span>
            </div>
            <div className="rounded-full border border-white/80 bg-white/80 px-4 py-3 text-sm text-slate-600">
              Peak switches{" "}
              <span className="font-semibold text-slate-950">{peakSwitches}/10</span>
            </div>
            <div className="rounded-full border border-white/80 bg-white/80 px-4 py-3 text-sm text-slate-600">
              Strongest window{" "}
              <span className="font-semibold text-slate-950">12m-18m</span>
            </div>
          </div>
        </div>

        <div className="mt-8 h-[360px] rounded-[1.9rem] border border-white/80 bg-[linear-gradient(180deg,rgba(255,255,255,0.9)_0%,rgba(232,244,255,0.88)_100%)] p-4 sm:p-6">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={attentionTimeline}>
              <defs>
                <linearGradient id="focusFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#4DA6FF" stopOpacity={0.48} />
                  <stop offset="100%" stopColor="#DCEEFF" stopOpacity={0.1} />
                </linearGradient>
                <linearGradient id="switchFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#227AE8" stopOpacity={0.7} />
                  <stop offset="100%" stopColor="#DCEEFF" stopOpacity={0.22} />
                </linearGradient>
              </defs>
              <CartesianGrid
                stroke="rgba(148,163,184,0.18)"
                strokeDasharray="4 6"
                vertical={false}
              />
              <XAxis
                dataKey="label"
                tickLine={false}
                axisLine={false}
                tick={{ fill: "#64748b", fontSize: 12 }}
                interval={1}
              />
              <YAxis
                yAxisId="focus"
                domain={[0, 100]}
                tickLine={false}
                axisLine={false}
                tick={{ fill: "#64748b", fontSize: 12 }}
              />
              <YAxis
                yAxisId="switch"
                orientation="right"
                domain={[0, 10]}
                tickLine={false}
                axisLine={false}
                tick={{ fill: "#64748b", fontSize: 12 }}
              />
              <Tooltip content={<TimelineTooltip />} />
              <Bar
                yAxisId="switch"
                dataKey="switchIntensity"
                barSize={14}
                fill="url(#switchFill)"
                radius={[14, 14, 0, 0]}
              />
              <Area
                yAxisId="focus"
                type="monotone"
                dataKey="focusScore"
                stroke="#227AE8"
                strokeWidth={3}
                fill="url(#focusFill)"
                activeDot={{ r: 5, fill: "#227AE8" }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </GlassPanel>
    </motion.section>
  );
}
