import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useJobTrack } from "@/lib/jobtrack/context";
import { statusLabels } from "@/lib/jobtrack/i18n";
import { JOB_STATUSES, type Job, type JobStatus } from "@/lib/jobtrack/types";
import { toast } from "sonner";

type FormState = {
  company: string;
  position: string;
  location: string;
  salary: string;
  link: string;
  status: JobStatus;
  notes: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const empty: FormState = {
  company: "",
  position: "",
  location: "",
  salary: "",
  link: "",
  status: "Applied",
  notes: "",
};

export function JobFormDialog({
  open,
  onOpenChange,
  editing,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  editing: Job | null;
}) {
  const { addJob, updateJob, t, language } = useJobTrack();
  const [form, setForm] = useState<FormState>(empty);
  const [errors, setErrors] = useState<FormErrors>({});

  useEffect(() => {
    if (open) {
      setForm(
        editing
          ? {
              company: editing.company,
              position: editing.position,
              location: editing.location,
              salary: editing.salary,
              link: editing.link,
              status: editing.status,
              notes: editing.notes,
            }
          : empty,
      );
      setErrors({});
    }
  }, [open, editing]);

  function validate(): FormErrors {
    const next: FormErrors = {};
    if (!form.company.trim()) next.company = t("companyRequired");
    if (!form.position.trim()) next.position = t("positionRequired");
    if (form.link.trim()) {
      try {
        new URL(form.link);
      } catch {
        next.link = t("invalidUrl");
      }
    }
    if (form.notes.length > 300) next.notes = t("notesLimit");
    return next;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const v = validate();
    setErrors(v);
    if (Object.keys(v).length > 0) return;
    if (editing) {
      updateJob(editing.id, form);
      toast.success(t("updatedToast"));
    } else {
      addJob(form);
      toast.success(t("appliedToast"));
    }
    onOpenChange(false);
  }

  function field<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>{editing ? t("editApplication") : t("newApplication")}</DialogTitle>
          <DialogDescription>{t("appSubtitle")}</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-1.5">
              <Label htmlFor="company">{t("company")} *</Label>
              <Input
                id="company"
                value={form.company}
                onChange={(e) => field("company", e.target.value)}
                placeholder={t("companyPlaceholder")}
                aria-invalid={!!errors.company}
              />
              {errors.company && <p className="text-xs text-destructive">{errors.company}</p>}
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="position">{t("position")} *</Label>
              <Input
                id="position"
                value={form.position}
                onChange={(e) => field("position", e.target.value)}
                placeholder={t("positionPlaceholder")}
                aria-invalid={!!errors.position}
              />
              {errors.position && <p className="text-xs text-destructive">{errors.position}</p>}
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="location">{t("location")}</Label>
              <Input
                id="location"
                value={form.location}
                onChange={(e) => field("location", e.target.value)}
                placeholder={t("locationPlaceholder")}
              />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="salary">{t("salary")}</Label>
              <Input
                id="salary"
                value={form.salary}
                onChange={(e) => field("salary", e.target.value)}
                placeholder={t("salaryPlaceholder")}
              />
            </div>
            <div className="grid gap-1.5 sm:col-span-2">
              <Label htmlFor="link">{t("vacancyLink")}</Label>
              <Input
                id="link"
                value={form.link}
                onChange={(e) => field("link", e.target.value)}
                placeholder={t("linkPlaceholder")}
                aria-invalid={!!errors.link}
              />
              {errors.link && <p className="text-xs text-destructive">{errors.link}</p>}
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="status">{t("status")}</Label>
              <Select value={form.status} onValueChange={(v) => field("status", v as JobStatus)}>
                <SelectTrigger id="status">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {JOB_STATUSES.map((s) => (
                    <SelectItem key={s} value={s}>
                      {statusLabels[language][s]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="notes">{t("notes")}</Label>
            <Textarea
              id="notes"
              value={form.notes}
              onChange={(e) => field("notes", e.target.value)}
              placeholder={t("notesPlaceholder")}
              rows={3}
              aria-invalid={!!errors.notes}
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>{errors.notes ?? ""}</span>
              <span className={form.notes.length > 300 ? "text-destructive" : ""}>
                {form.notes.length}/300
              </span>
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>
              {t("cancel")}
            </Button>
            <Button type="submit">{editing ? t("saveChanges") : t("save")}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
