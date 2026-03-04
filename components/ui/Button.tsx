import { cn } from "@/lib/utils";
import Link from "next/link";
import { type ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "ghost" | "outline" | "gold";
  size?: "sm" | "md" | "lg";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  external?: boolean;
}

const variants = {
  primary:
    "bg-sovereign text-white hover:bg-sovereign-700 shadow-sm hover:shadow-sovereign/30 focus:ring-sovereign/40",
  secondary:
    "bg-white text-sovereign border border-sovereign/20 hover:bg-sovereign/5 focus:ring-sovereign/30",
  ghost:
    "text-sovereign hover:bg-sovereign/8 dark:text-white dark:hover:bg-white/10 focus:ring-sovereign/30",
  outline:
    "border border-white/30 text-white hover:bg-white/10 focus:ring-white/30",
  gold:
    "bg-gold text-sovereign-900 hover:bg-gold-dark font-semibold focus:ring-gold/40",
};

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-2.5 text-sm",
  lg: "px-8 py-3.5 text-base",
};

export function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  className,
  onClick,
  type = "button",
  disabled,
  external,
}: ButtonProps) {
  const baseClasses = cn(
    "inline-flex items-center justify-center gap-2 font-semibold rounded-md",
    "transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2",
    "disabled:opacity-50 disabled:cursor-not-allowed",
    variants[variant],
    sizes[size],
    className
  );

  if (href) {
    return (
      <Link
        href={href}
        className={baseClasses}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={baseClasses}
    >
      {children}
    </button>
  );
}
