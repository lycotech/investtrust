import { CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface TrustBadgeProps {
  label: string;
  light?: boolean;
  className?: string;
}

export function TrustBadge({ label, light, className }: TrustBadgeProps) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <CheckCircle2
        className={cn("w-4 h-4 shrink-0", light ? "text-gold" : "text-sovereign")}
      />
      <span
        className={cn(
          "text-sm font-medium",
          light ? "text-white/80" : "text-foreground/70"
        )}
      >
        {label}
      </span>
    </div>
  );
}
