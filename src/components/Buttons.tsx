import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full text-sm font-semibold tracking-tight transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const variants = {
  gradient:
    "bg-brand-gradient text-primary-foreground shadow-[var(--glow-brand)] hover:shadow-[0_18px_50px_-10px_color-mix(in_oklab,var(--primary-glow)_80%,transparent)] hover:brightness-110",
  outline:
    "border border-border-strong text-foreground hover:bg-secondary/70 hover:border-primary-glow",
  ghost: "text-muted-foreground hover:text-foreground",
} as const;

const sizes = {
  sm: "h-9 px-4",
  md: "h-11 px-6",
  lg: "h-13 px-8 text-base",
} as const;

type Common = {
  children: ReactNode;
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  className?: string;
};

export function ActionLink({
  href,
  external = true,
  variant = "gradient",
  size = "md",
  className = "",
  children,
}: Common & { href: string; external?: boolean }) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      data-cursor
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </a>
  );
}

export function ActionRoute({
  to,
  variant = "gradient",
  size = "md",
  className = "",
  children,
}: Common & { to: string }) {
  return (
    <Link
      to={to}
      data-cursor
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </Link>
  );
}

export function ActionButton({
  variant = "gradient",
  size = "md",
  className = "",
  children,
  ...rest
}: Common & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      data-cursor
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
