import { cn } from "@/lib/utils";
import { useJobTrack } from "@/lib/jobtrack/context";
import { statusLabels } from "@/lib/jobtrack/i18n";
import type { JobStatus } from "@/lib/jobtrack/types";

const styles: Record<JobStatus, string> = {
  Applied: "bg-status-applied/10 text-status-applied ring-status-applied/20",
  Interview: "bg-status-interview/10 text-status-interview ring-status-interview/20",
  Offer: "bg-status-offer/10 text-status-offer ring-status-offer/20",
  Rejected: "bg-status-rejected/10 text-status-rejected ring-status-rejected/20",
};

export function StatusBadge({ status, className }: { status: JobStatus; className?: string }) {
  const { language } = useJobTrack();
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset",
        styles[status],
        className,
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {statusLabels[language][status]}
    </span>
  );
}
