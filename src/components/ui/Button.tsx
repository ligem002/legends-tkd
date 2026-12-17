import { Link } from "react-router-dom";
import type { ReactNode } from "react";

type Variant = "primary" | "ghost" | "light" | "outline";

const base =
  "group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold tracking-wide transition-all duration-300 will-change-transform";

const variants: Record<Variant, string> = {
  primary:
    "bg-crimson text-white shadow-[0_12px_24px_-12px_rgba(193,18,31,0.7)] hover:-translate-y-0.5 hover:bg-[#a30f1a] hover:shadow-[0_18px_32px_-12px_rgba(193,18,31,0.75)]",
  ghost:
    "border border-ink/20 bg-transparent text-ink hover:-translate-y-0.5 hover:border-ink hover:bg-ink/[0.04]",
  light: "bg-paper text-ink hover:-translate-y-0.5 hover:bg-white",
  outline:
    "border border-paper/45 bg-transparent text-paper hover:-translate-y-0.5 hover:border-paper hover:bg-paper/[0.08]",
};

interface Props {
  to?: string;
  href?: string;
  variant?: Variant;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
  type?: "button" | "submit";
}

export function Arrow() {
  return (
    <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
      →
    </span>
  );
}

export default function Button({
  to,
  href,
  variant = "primary",
  children,
  className = "",
  onClick,
  disabled,
  type = "button",
}: Props) {
  const classes = `${base} ${variants[variant]} ${disabled ? "pointer-events-none cursor-progress opacity-60" : ""} ${className}`;

  if (to) return <Link to={to} className={classes}>{children}</Link>;
  if (href) return <a href={href} className={classes}>{children}</a>;
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {children}
    </button>
  );
}