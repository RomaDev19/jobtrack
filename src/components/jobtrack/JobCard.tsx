import { useState } from "react";
import { Building2, MapPin, Wallet, ExternalLink, Pencil, Trash2, CalendarDays } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "./StatusBadge";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useJobTrack } from "@/lib/jobtrack/context";
import type { Job } from "@/lib/jobtrack/types";
import { toast } from "sonner";

export function JobCard({ job, onEdit }: { job: Job; onEdit: (job: Job) => void }) {
  const { deleteJob, t, language } = useJobTrack();
  const [confirmOpen, setConfirmOpen] = useState(false);

  const created = new Date(job.createdAt).toLocaleDateString(language === "uk" ? "uk-UA" : "en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <Card className="group relative overflow-hidden border-border/60 transition-all hover:border-primary/40 hover:shadow-md">
      <CardContent className="p-5">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
              <Building2 className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{job.company}</span>
            </div>
            <h3 className="mt-1 truncate text-lg font-semibold text-foreground">{job.position}</h3>
          </div>
          <StatusBadge status={job.status} />
        </div>

        <div className="mt-4 grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
          {job.location && (
            <div className="flex min-w-0 items-center gap-2">
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{job.location}</span>
            </div>
          )}
          {job.salary && (
            <div className="flex min-w-0 items-center gap-2">
              <Wallet className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{job.salary}</span>
            </div>
          )}
          <div className="flex min-w-0 items-center gap-2">
            <CalendarDays className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">{t("added")}: {created}</span>
          </div>
          {job.link && (
            <a
              href={job.link}
              target="_blank"
              rel="noreferrer"
              className="flex min-w-0 items-center gap-2 text-primary transition-colors hover:text-primary/80"
            >
              <ExternalLink className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{t("openVacancy")}</span>
            </a>
          )}
        </div>

        {job.notes && (
          <p className="mt-4 line-clamp-3 rounded-lg bg-muted/50 px-3 py-2 text-sm text-muted-foreground">
            {job.notes}
          </p>
        )}

        <div className="mt-4 flex items-center justify-end gap-1.5">
          <Button size="sm" variant="ghost" onClick={() => onEdit(job)}>
            <Pencil className="h-3.5 w-3.5" />
            {t("edit")}
          </Button>
          <Button
            size="sm"
            variant="ghost"
            className="text-destructive hover:bg-destructive/10 hover:text-destructive"
            onClick={() => setConfirmOpen(true)}
          >
            <Trash2 className="h-3.5 w-3.5" />
            {t("delete")}
          </Button>
        </div>
      </CardContent>

      <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t("deleteTitle")}</AlertDialogTitle>
            <AlertDialogDescription>{t("deleteConfirm")}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t("cancel")}</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={() => {
                deleteJob(job.id);
                toast.success(t("deletedToast"));
              }}
            >
              {t("confirmDelete")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Card>
  );
}
