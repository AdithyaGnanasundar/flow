import Image from "next/image";
import Link from "next/link";

export function Brand() {
  return (
    <Link href="/" className="inline-flex items-center gap-3 text-slate-950">
      <span className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white shadow-[0_18px_48px_-26px_rgba(77,166,255,0.65)] ring-1 ring-slate-200/70">
        <Image
          src="/flow-logo.png"
          alt="Flow"
          width={44}
          height={44}
          className="object-contain p-1.5"
          priority
        />
      </span>
      <span className="font-display text-lg font-semibold tracking-[-0.04em]">
        Flow.ai
      </span>
    </Link>
  );
}

