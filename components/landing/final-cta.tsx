import { ArrowRight, Play } from "lucide-react";
import { PrimaryButton } from "@/components/ui/primary-button";

export function FinalCta() {
  return (
    <section id="cta" className="container-shell pt-28">
      <div className="relative overflow-hidden rounded-[2.2rem] border border-white/80 bg-[linear-gradient(135deg,rgba(255,255,255,0.96)_0%,rgba(220,238,255,0.9)_50%,rgba(77,166,255,0.16)_100%)] px-7 py-10 shadow-[0_35px_100px_-55px_rgba(77,166,255,0.9)] sm:px-10 sm:py-12">
        <div className="pointer-events-none absolute -right-12 top-0 h-48 w-48 rounded-full bg-sky-200/50 blur-3xl" />
        <div className="pointer-events-none absolute left-0 top-16 h-36 w-36 rounded-full bg-cyan-200/50 blur-3xl" />

        <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <span className="eyebrow">Interactive Demo</span>
            <h2 className="mt-6 max-w-3xl text-4xl font-semibold tracking-[-0.05em] text-slate-950 sm:text-5xl">
              Watch Flow turn a messy study hour into a focus profile.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
              Simulated session states, animated analytics, and AI-style guidance,
              all wrapped in a clean, production-quality interface.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <PrimaryButton href="/demo" icon={<ArrowRight className="h-4 w-4" />}>
              Try Demo
            </PrimaryButton>
            <PrimaryButton href="#features" secondary icon={<Play className="h-4 w-4" />}>
              See Features
            </PrimaryButton>
          </div>
        </div>
      </div>
    </section>
  );
}

