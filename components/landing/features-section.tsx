import type { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import { Activity, BarChart3, Brain, Layers3 } from "lucide-react";
import { GlassPanel } from "@/components/ui/glass-panel";
import { SectionHeading } from "@/components/ui/section-heading";

type Feature = {
  title: string;
  description: string;
  detail: string;
  icon: LucideIcon;
};

const features: Feature[] = [
  {
    title: "Attention Timeline Visualization",
    description:
      "See attention rise, dip, and recover across the full study session.",
    detail: "Gradient timelines make fragmentation and recovery feel obvious at a glance.",
    icon: Activity,
  },
  {
    title: "Focus Metrics",
    description:
      "Track streaks, switches, distraction time, and repeatable focus windows.",
    detail: "Animated metric cards turn raw behavior into something you can act on.",
    icon: BarChart3,
  },
  {
    title: "AI Insights Engine",
    description:
      "Generate product-style observations about what is helping or hurting focus.",
    detail: "Recommendations feel personalized rather than generic or timer-based.",
    icon: Brain,
  },
  {
    title: "Behavioral Pattern Detection",
    description:
      "Highlight recurring attention loops like fatigue, context switching, and rebound.",
    detail: "Flow explains patterns that traditional time trackers simply ignore.",
    icon: Layers3,
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="container-shell pt-28">
      <SectionHeading
        eyebrow="Features"
        title="A focus product that looks beyond the timer."
        description="Every surface is designed to feel like a real analytics product: crisp motion, readable signals, and a demo that behaves like a live system."
        centered
      />

      <div className="mt-14 grid gap-6 lg:grid-cols-2 xl:grid-cols-4">
        {features.map((feature, index) => {
          const Icon = feature.icon;

          return (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
            >
              <GlassPanel className="h-full p-7 transition-transform duration-300 hover:-translate-y-1.5">
                <div className="flex h-14 w-14 items-center justify-center rounded-[1.25rem] bg-[linear-gradient(145deg,rgba(77,166,255,0.18)_0%,rgba(255,255,255,0.92)_100%)] text-sky-700 shadow-[0_18px_40px_-30px_rgba(77,166,255,0.75)]">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-6 text-xl font-semibold tracking-[-0.04em] text-slate-950">
                  {feature.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-slate-600">
                  {feature.description}
                </p>
                <p className="mt-5 rounded-[1.4rem] border border-sky-100 bg-sky-50/70 px-4 py-4 text-sm leading-6 text-slate-700">
                  {feature.detail}
                </p>
              </GlassPanel>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
