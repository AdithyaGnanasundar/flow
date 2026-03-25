"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, RefreshCw } from "lucide-react";
import { useEffect, useState } from "react";
import { Brand } from "@/components/brand";
import { PrimaryButton } from "@/components/ui/primary-button";
import {
  demoCompressionSeconds,
  processingMessages,
  totalSessionSeconds,
} from "@/lib/flow-data";
import { AttentionTimeline } from "./attention-timeline";
import { InsightsPanel } from "./insights-panel";
import { MetricsDashboard } from "./metrics-dashboard";
import { ProcessingStatus } from "./processing-status";
import { StudySession } from "./study-session";

type DemoPhase = "session" | "processing" | "ready";

export function DemoPage() {
  const [runId, setRunId] = useState(0);
  const [simulatedSeconds, setSimulatedSeconds] = useState(0);
  const [phase, setPhase] = useState<DemoPhase>("session");
  const [processingIndex, setProcessingIndex] = useState(0);

  useEffect(() => {
    setSimulatedSeconds(0);
    setPhase("session");
    setProcessingIndex(0);

    const tickMs = 150;
    const totalTicks = (demoCompressionSeconds * 1000) / tickMs;
    const stepSeconds = totalSessionSeconds / totalTicks;

    const interval = window.setInterval(() => {
      setSimulatedSeconds((previousSeconds) => {
        const nextSeconds = Math.min(totalSessionSeconds, previousSeconds + stepSeconds);

        if (nextSeconds >= totalSessionSeconds) {
          window.clearInterval(interval);
          setPhase("processing");
        }

        return nextSeconds;
      });
    }, tickMs);

    return () => {
      window.clearInterval(interval);
    };
  }, [runId]);

  useEffect(() => {
    if (phase !== "processing") {
      return;
    }

    const timeouts = [
      window.setTimeout(() => setProcessingIndex(1), 900),
      window.setTimeout(() => setProcessingIndex(2), 1800),
      window.setTimeout(() => setPhase("ready"), 2700),
    ];

    return () => {
      timeouts.forEach((timeout) => window.clearTimeout(timeout));
    };
  }, [phase]);

  return (
    <main className="relative min-h-screen pb-20">
      <div className="pointer-events-none absolute left-0 top-0 h-72 w-72 rounded-full bg-sky-200/40 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-12 h-72 w-72 rounded-full bg-cyan-200/40 blur-3xl" />

      <header className="container-shell pt-6">
        <div className="glass-panel flex flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <Brand />
          <div className="flex flex-wrap gap-3">
            <PrimaryButton href="/" secondary icon={<ArrowLeft className="h-4 w-4" />}>
              Back Home
            </PrimaryButton>
            <PrimaryButton
              onClick={() => setRunId((currentRunId) => currentRunId + 1)}
              icon={<RefreshCw className="h-4 w-4" />}
            >
              Replay Demo
            </PrimaryButton>
          </div>
        </div>
      </header>

      <section className="container-shell pt-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
        >
          <span className="eyebrow">Interactive Demo</span>
          <h1 className="mt-6 max-w-4xl text-5xl font-semibold tracking-[-0.06em] text-slate-950 sm:text-6xl">
            See Flow turn a study session into an attention mirror.
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
            One simulated hour. Four stages. A polished walkthrough of how Flow
            would visualize focus, fragmentation, and AI-generated guidance.
          </p>
        </motion.div>
      </section>

      <section className="container-shell mt-10 space-y-6">
        <StudySession simulatedSeconds={simulatedSeconds} phase={phase} />

        <AnimatePresence mode="wait">
          {phase === "processing" ? (
            <ProcessingStatus
              key="processing"
              activeIndex={processingIndex}
              message={processingMessages[processingIndex]}
            />
          ) : null}
        </AnimatePresence>

        {phase === "ready" ? (
          <>
            <AttentionTimeline />
            <MetricsDashboard />
            <InsightsPanel />
          </>
        ) : null}
      </section>
    </main>
  );
}
