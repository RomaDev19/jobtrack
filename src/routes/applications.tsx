import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Plus, Search, Briefcase, SearchX } from "lucide-react";
import { Topbar } from "@/components/jobtrack/Topbar";
import { JobCard } from "@/components/jobtrack/JobCard";
import { EmptyState } from "@/components/jobtrack/EmptyState";
import { JobFormDialog } from "@/components/jobtrack/JobForm";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useJobTrack } from "@/lib/jobtrack/context";
import { statusLabels } from "@/lib/jobtrack/i18n";
import { JOB_STATUSES, type Job, type JobStatus, type SortOrder } from "@/lib/jobtrack/types";

export const Route = createFileRoute("/applications")({
  head: () => ({
    meta: [
      { title: "Applications — JobTrack" },
      { name: "description", content: "Search, filter and manage all your tracked job applications." },
    ],
  }),
  component: ApplicationsPage,
});

function ApplicationsPage() {
  const { jobs, t, language } = useJobTrack();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"All" | JobStatus>("All");
  const [sortOrder, setSortOrder] = useState<SortOrder>("newest");
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Job | null>(null);

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return jobs
      .filter((j) => {
        const matchesQ =
          !q || j.company.toLowerCase().includes(q) || j.position.toLowerCase().includes(q);
        const matchesS = statusFilter === "All" || j.status === statusFilter;
        return matchesQ && matchesS;
      })
      .sort((a, b) => {
        const da = new Date(a.createdAt).getTime();
        const db = new Date(b.createdAt).getTime();
        return sortOrder === "newest" ? db - da : da - db;
      });
  }, [jobs, search, statusFilter, sortOrder]);

  function openNew() {
    setEditing(null);
    setOpen(true);
  }
  function openEdit(job: Job) {
    setEditing(job);
    setOpen(true);
  }

  return (
    <>
      <Topbar
        title={t("applicationsTitle")}
        subtitle={t("applicationsSubtitle")}
        actions={
          <Button size="sm" onClick={openNew} className="gap-1.5">
            <Plus className="h-4 w-4" />
            <span className="hidden sm:inline">{t("addApplication")}</span>
          </Button>
        }
      />
      <main className="flex-1 px-4 py-6 md:px-6 md:py-8">
        <div className="mx-auto max-w-7xl space-y-6">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-[minmax(0,1fr)_auto_auto]">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t("searchPlaceholder")}
                className="pl-9"
              />
            </div>
            <Select value={statusFilter} onValueChange={(v) => setStatusFilter(v as "All" | JobStatus)}>
              <SelectTrigger className="sm:w-44">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">{t("allStatuses")}</SelectItem>
                {JOB_STATUSES.map((s) => (
                  <SelectItem key={s} value={s}>
                    {statusLabels[language][s]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={sortOrder} onValueChange={(v) => setSortOrder(v as SortOrder)}>
              <SelectTrigger className="sm:w-44">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">{t("newest")}</SelectItem>
                <SelectItem value="oldest">{t("oldest")}</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {jobs.length === 0 ? (
            <EmptyState
              icon={Briefcase}
              title={t("noApplications")}
              description={t("emptyText")}
              action={
                <Button onClick={openNew} className="gap-1.5">
                  <Plus className="h-4 w-4" />
                  {t("addApplication")}
                </Button>
              }
            />
          ) : filtered.length === 0 ? (
            <EmptyState icon={SearchX} title={t("noResults")} description={t("noResultsText")} />
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((job) => (
                <JobCard key={job.id} job={job} onEdit={openEdit} />
              ))}
            </div>
          )}
        </div>
      </main>
      <JobFormDialog open={open} onOpenChange={setOpen} editing={editing} />
    </>
  );
}
