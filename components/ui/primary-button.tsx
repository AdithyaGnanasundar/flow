import type { ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type BaseButtonProps = {
  children: ReactNode;
  className?: string;
  secondary?: boolean;
  icon?: ReactNode;
};

type LinkButtonProps = BaseButtonProps & {
  href: string;
  onClick?: never;
};

type ActionButtonProps = BaseButtonProps & {
  href?: never;
  onClick: () => void;
};

type PrimaryButtonProps = LinkButtonProps | ActionButtonProps;

const sharedClassName =
  "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300";

export function PrimaryButton(props: PrimaryButtonProps) {
  const className = cn(
    sharedClassName,
    props.secondary
      ? "border border-slate-200 bg-white/90 text-slate-700 hover:border-sky-200 hover:bg-sky-50"
      : "bg-[linear-gradient(135deg,#4DA6FF_0%,#227AE8_100%)] text-white shadow-[0_24px_55px_-24px_rgba(34,122,232,0.85)] hover:-translate-y-0.5 hover:shadow-[0_30px_70px_-28px_rgba(34,122,232,0.9)]",
    props.className,
  );

  if (props.href) {
    return (
      <Link href={props.href} className={className}>
        {props.children}
        {props.icon}
      </Link>
    );
  }

  return (
    <button type="button" onClick={props.onClick} className={className}>
      {props.children}
      {props.icon}
    </button>
  );
}
