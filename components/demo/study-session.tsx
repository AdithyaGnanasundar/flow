import { AnimatePresence, motion } from "framer-motion";
import { Clock3, MoveRight, Sparkles } from "lucide-react";
import {
  activityPalette,
  formatClock,
  formatDuration,
  getActivityAtTime,
  studySequence,
  totalSessionSeconds,
} from "@/lib/flow-data";
import { cn } from "@/lib/utils";
import { GlassPanel } from "@/components/ui/glass-panel";

type StudySessionProps = {
  simulatedSeconds: number;
  phase: "session" | "processing" | "ready";
};

export function StudySession({
  simulatedSeconds,
  phase,
}: StudySessionProps) {
  const clampedSeconds = Math.min(simulatedSeconds, totalSessionSeconds);
  const currentActivity = getActivityAtTime(clampedSeconds);
  const nextActivity = studySequence.find((segment) => segment.start > clampedSeconds);
  const completedActivities = studySequence
    .filter((segment) => segment.end <= clampedSeconds)
    .slice(-3)
    .reverse();
  const progress = clampedSeconds / totalSessionSeconds;
  const palette = activityPalette[currentActivity.label];
  const segmentProgress = Math.min(
    1,
    Math.max(
      0,
      (clampedSeconds - currentActivity.start) / currentActivity.duration,
    ),
  );
  const liveFocus = Math.round(
    currentActivity.focusScore + Math.sin(clampedSeconds / 28) * 4,
  );
  const liveSwitchIntensity = Number(
    (
      currentActivity.switchIntensity +
      (Math.cos(clampedSeconds / 18) + 1) * 0.35
    ).toFixed(1),
  );

  return (
    <GlassPanel className="p-7 sm:p-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <span className="eyebrow">Step 1 · Simulated Study Session</span>
          <h2 className="mt-5 text-3xl font-semibold tracking-[-0.05em] text-slate-950">
            A one-hour study block, compressed into a live attention feed.
          </h2>
          <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">
            Flow simulates a realistic sequence of focus states, then watches how
            attention changes as the session unfolds.
          </p>
        </div>
        <div
          className={cn(
            "inline-flex items-center gap-2 rounded-full border px-4 py-3 text-sm font-semibold",
            phase === "session"
              ? "border-sky-200 bg-white/80 text-sky-700"
              : "border-emerald-200 bg-white/80 text-emerald-700",
          )}
        >
          <span
            className={cn(
              "h-2.5 w-2.5 rounded-full",
              phase === "session" ? "bg-sky-500 pulse-soft" : "bg-emerald-500",
            )}
          />
          {phase === "session" ? "Live simulation" : "Session complete"}
        </div>
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-[1.08fr_0.92fr]">
        <div>
          <div className="rounded-[1.9rem] border border-white/80 bg-[linear-gradient(180deg,rgba(255,255,255,0.94)_0%,rgba(232,244,255,0.95)_100%)] p-6">
            <div className="flex items-center gap-3 text-slate-500">
              <Clock3 className="h-4 w-4 text-sky-700" />
              <p className="text-sm font-semibold uppercase tracking-[0.2em]">
                Session clock
              </p>
            </div>
            <div className="mt-6 flex items-end gap-4">
              <span className="font-display text-6xl font-semibold leading-none text-slate-950 sm:text-7xl">
                {formatClock(clampedSeconds)}
              </span>
              <span className="pb-2 text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
                of 60m
              </span>
            </div>
            <p className="mt-4 text-sm leading-6 text-slate-600">
              Flow compresses a full study hour into a 24-second demo while keeping
              activity changes easy to follow.
            </p>

            <div className="mt-8">
              <div className="relative flex h-5 overflow-hidden rounded-full bg-slate-100">
                {studySequence.map((segment) => (
                  <div
                    key={segment.id}
                    style={{
                      width: `${(segment.duration / totalSessionSeconds) * 100}%`,
                    }}
                    className={cn(
                      "h-full transition-opacity duration-300",
                      activityPalette[segment.label].strong,
                      segment.id === currentActivity.id ? "opacity-100" : "opacity-60",
                    )}
                  />
                ))}
                <div
                  className="absolute inset-y-[-2px] z-10 w-1.5 -translate-x-1/2 rounded-full bg-white shadow-[0_0_0_4px_rgba(77,166,255,0.18)]"
                  style={{ left: `${Math.min(progress * 100, 100)}%` }}
                />
              </div>

              <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                {Object.entries(activityPalette).map(([label, colors]) => (
                  <div
                    key={label}
                    className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-2"
                  >
                    <span className={cn("h-2.5 w-2.5 rounded-full", colors.strong)} />
                    {label}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentActivity.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28 }}
                className="rounded-[1.9rem] border border-white/80 bg-[linear-gradient(145deg,rgba(255,255,255,0.94)_0%,rgba(220,238,255,0.9)_100%)] p-6"
              >
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
                      Current activity
                    </p>
                    <h3 className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-slate-950">
                      {currentActivity.label}
                    </h3>
                    <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">
                      {currentActivity.detail}
                    </p>
                  </div>
                  <div
                    className={cn(
                      "inline-flex items-center rounded-full px-4 py-2 text-sm font-semibold",
                      palette.soft,
                      palette.text,
                    )}
                  >
                    {currentActivity.signal}
                  </div>
                </div>

                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  <div className="rounded-[1.4rem] border border-white/80 bg-white/80 p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                      Attention score
                    </p>
                    <p className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-slate-950">
                      {liveFocus}%
                    </p>
                  </div>
                  <div className="rounded-[1.4rem] border border-white/80 bg-white/80 p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                      Switch intensity
                    </p>
                    <p className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-slate-950">
                      {liveSwitchIntensity}
                    </p>
                  </div>
                  <div className="rounded-[1.4rem] border border-white/80 bg-white/80 p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                      Time to next shift
                    </p>
                    <p className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-slate-950">
                      {nextActivity
                        ? formatDuration(Math.max(nextActivity.start - clampedSeconds, 0))
                        : "Done"}
                    </p>
                  </div>
                </div>

                <div className="mt-6">
                  <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                    <span>Segment progress</span>
                    <span>{Math.round(segmentProgress * 100)}%</span>
                  </div>
                  <div className="mt-3 h-3 overflow-hidden rounded-full bg-white/90">
                    <motion.div
                      className="h-full rounded-full bg-[linear-gradient(90deg,#4DA6FF_0%,#227AE8_100%)]"
                      initial={{ width: 0 }}
                      animate={{ width: `${segmentProgress * 100}%` }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[1.9rem] border border-white/80 bg-white/80 p-6">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-[1.25rem] bg-sky-100 text-sky-700">
                <Sparkles className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                  Live readout
                </p>
                <p className="mt-1 text-lg font-semibold tracking-[-0.03em] text-slate-950">
                  {currentActivity.note}
                </p>
              </div>
            </div>
            <div className="mt-6 rounded-[1.5rem] border border-sky-100 bg-sky-50/70 p-4 text-sm leading-7 text-slate-700">
              Flow is paying attention to recovery moments, abrupt switches, and
              where deep focus seems most sustainable.
            </div>
          </div>

          <div className="rounded-[1.9rem] border border-white/80 bg-white/80 p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                  Session path
                </p>
                <p className="mt-2 text-lg font-semibold tracking-[-0.03em] text-slate-950">
                  What just happened, and what comes next.
                </p>
              </div>
              <MoveRight className="h-5 w-5 text-slate-400" />
            </div>

            <div className="mt-6 space-y-3">
              {completedActivities.map((segment) => (
                <div
                  key={segment.id}
                  className="flex items-center justify-between rounded-[1.35rem] border border-slate-100 bg-slate-50/80 px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={cn(
                        "h-3 w-3 rounded-full",
                        activityPalette[segment.label].strong,
                      )}
                    />
                    <div>
                      <p className="text-sm font-semibold text-slate-950">
                        {segment.label}
                      </p>
                      <p className="text-sm text-slate-500">{segment.note}</p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                    Complete
                  </span>
                </div>
              ))}

              <div className="flex items-center justify-between rounded-[1.35rem] border border-sky-100 bg-sky-50/70 px-4 py-3">
                <div className="flex items-center gap-3">
                  <span
                    className={cn(
                      "h-3 w-3 rounded-full",
                      activityPalette[currentActivity.label].strong,
                    )}
                  />
                  <div>
                    <p className="text-sm font-semibold text-slate-950">
                      {currentActivity.label}
                    </p>
                    <p className="text-sm text-slate-500">{currentActivity.note}</p>
                  </div>
                </div>
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-700">
                  Live
                </span>
              </div>

              {nextActivity ? (
                <div className="flex items-center justify-between rounded-[1.35rem] border border-slate-100 bg-white/80 px-4 py-3">
                  <div className="flex items-center gap-3">
                    <span
                      className={cn(
                        "h-3 w-3 rounded-full",
                        activityPalette[nextActivity.label].strong,
                      )}
                    />
                    <div>
                      <p className="text-sm font-semibold text-slate-950">
                        {nextActivity.label}
                      </p>
                      <p className="text-sm text-slate-500">{nextActivity.note}</p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                    Up next
                  </span>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </GlassPanel>
  );
}
