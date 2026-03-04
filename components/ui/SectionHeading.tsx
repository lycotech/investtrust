import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  light = false,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-12",
        align === "center" && "text-center",
        className
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            "text-xs font-semibold tracking-[0.2em] uppercase mb-3",
            light ? "text-gold/80" : "text-gold"
          )}
        >
          {eyebrow}
        </p>
      )}
      <div
        className={cn(
          "flex items-start gap-4",
          align === "center" && "justify-center"
        )}
      >
        {align === "left" && (
          <div className="w-0.5 h-10 bg-gold mt-1 shrink-0 hidden sm:block" />
        )}
        <h2
          className={cn(
            "font-serif text-3xl sm:text-4xl font-semibold tracking-tight leading-tight text-balance",
            light ? "text-white" : "text-foreground"
          )}
        >
          {title}
        </h2>
      </div>
      {subtitle && (
        <p
          className={cn(
            "mt-4 text-base sm:text-lg leading-relaxed max-w-2xl",
            align === "center" && "mx-auto",
            light ? "text-white/65" : "text-muted-foreground"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
