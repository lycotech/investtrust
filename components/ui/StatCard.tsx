import { cn } from "@/lib/utils";

interface StatCardProps {
  value: string;
  label: string;
  description?: string;
  light?: boolean;
  className?: string;
}

export function StatCard({ value, label, description, light, className }: StatCardProps) {
  return (
    <div className={cn("", className)}>
      <p
        className={cn(
          "font-serif text-4xl sm:text-5xl font-bold tracking-tight",
          light ? "text-white" : "text-sovereign"
        )}
      >
        {value}
      </p>
      <p
        className={cn(
          "font-semibold text-sm mt-1",
          light ? "text-gold/90" : "text-gold"
        )}
      >
        {label}
      </p>
      {description && (
        <p
          className={cn(
            "text-sm mt-1",
            light ? "text-white/55" : "text-muted-foreground"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
