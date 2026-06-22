import type { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function StatCard({
  label,
  value,
  icon: Icon,
  tone = "default",
  hint,
}: {
  label: string;
  value: string | number;
  icon: LucideIcon;
  tone?: "default" | "applied" | "interview" | "offer" | "rejected";
  hint?: string;
}) {
  const toneClass: Record<string, string> = {
    default: "bg-primary/10 text-primary",
    applied: "bg-status-applied/10 text-status-applied",
    interview: "bg-status-interview/10 text-status-interview",
    offer: "bg-status-offer/10 text-status-offer",
    rejected: "bg-status-rejected/10 text-status-rejected",
  };
  return (
    <Card className="border-border/60 transition-shadow hover:shadow-sm">
      <CardContent className="p-5">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-xs font-medium uppercase tracking-wide text-muted-foreground">
              {label}
            </p>
            <p className="mt-1 text-3xl font-semibold tracking-tight text-foreground tabular-nums">
              {value}
            </p>
            {hint && <p className="mt-1 truncate text-xs text-muted-foreground">{hint}</p>}
          </div>
          <div className={cn("grid h-10 w-10 shrink-0 place-items-center rounded-xl", toneClass[tone])}>
            <Icon className="h-5 w-5" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
