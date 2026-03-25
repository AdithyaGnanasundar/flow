import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Brand } from "@/components/brand";
import { PrimaryButton } from "@/components/ui/primary-button";

export function Navbar() {
  return (
    <header className="container-shell sticky top-4 z-40 pt-4">
      <div className="glass-panel flex items-center justify-between rounded-full px-4 py-3 sm:px-5">
        <Brand />
        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 lg:flex">
          <Link href="#features" className="hover:text-slate-950">
            Features
          </Link>
          <Link href="#difference" className="hover:text-slate-950">
            Why it&apos;s different
          </Link>
          <Link href="#cta" className="hover:text-slate-950">
            Demo
          </Link>
        </nav>
        <PrimaryButton
          href="/demo"
          className="px-4 py-2.5 text-sm"
          icon={<ArrowRight className="h-4 w-4" />}
        >
          Try Demo
        </PrimaryButton>
      </div>
    </header>
  );
}

