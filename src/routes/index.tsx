import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Briefcase, Send, Calendar, Trophy, XCircle, Plus, ArrowRight, TrendingUp } from "lucide-react";
import { Topbar } from "@/components/jobtrack/Topbar";
import { StatCard } from "@/components/jobtrack/StatCard";
import { JobCard } from "@/components/jobtrack/JobCard";
import { EmptyState } from "@/components/jobtrack/EmptyState";
import { JobFormDialog } from "@/components/jobtrack/JobForm";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useJobTrack } from "@/lib/jobtrack/context";
import type { Job } from "@/lib/jobtrack/types";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard — JobTrack" },
      { name: "description", content: "Overview of your job search progress, stats, and recent applications." },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const { jobs, t } = useJobTrack();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Job | null>(null);

  const stats = useMemo(() => {
    const total = jobs.length;
    const applied = jobs.filter((j) => j.status === "Applied").length;
    const interview = jobs.filter((j) => j.status === "Interview").length;
    const offer = jobs.filter((j) => j.status === "Offer").length;
    const rejected = jobs.filter((j) => j.status === "Rejected").length;
    const responded = total - applied;
    const rate = total ? Math.round((responded / total) * 100) : 0;
    return { total, applied, interview, offer, rejected, rate };
  }, [jobs]);

  const recent = useMemo(
    () =>
      [...jobs]
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        .slice(0, 4),
    [jobs],
  );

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
        title={t("dashboardTitle")}
        subtitle={t("dashboardSubtitle")}
        actions={
          <Button size="sm" onClick={openNew} className="gap-1.5">
            <Plus className="h-4 w-4" />
            <span className="hidden sm:inline">{t("addApplication")}</span>
          </Button>
        }
      />
      <main className="flex-1 px-4 py-6 md:px-6 md:py-8">
        <div className="mx-auto max-w-7xl space-y-8">
          <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            <StatCard label={t("total")} value={stats.total} icon={Briefcase} />
            <StatCard label={t("applied")} value={stats.applied} icon={Send} tone="applied" />
            <StatCard label={t("interview")} value={stats.interview} icon={Calendar} tone="interview" />
            <StatCard label={t("offer")} value={stats.offer} icon={Trophy} tone="offer" />
            <StatCard label={t("rejected")} value={stats.rejected} icon={XCircle} tone="rejected" />
          </section>

          <section className="grid gap-4 lg:grid-cols-3">
            <Card className="border-border/60 lg:col-span-2">
              <CardContent className="p-5">
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
                  <div className="min-w-0">
                    <h2 className="text-base font-semibold">{t("recent")}</h2>
                    <p className="text-xs text-muted-foreground">{t("dashboardSubtitle")}</p>
                  </div>
                  <Button variant="ghost" size="sm" asChild>
                    <Link to="/applications" className="gap-1">
                      {t("viewAll")}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </Button>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {recent.length === 0 ? (
                    <div className="sm:col-span-2">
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
                    </div>
                  ) : (
                    recent.map((job) => <JobCard key={job.id} job={job} onEdit={openEdit} />)
                  )}
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/60 bg-gradient-to-br from-primary/5 via-card to-card">
              <CardContent className="flex h-full flex-col p-5">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary">
                  <TrendingUp className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-semibold">{t("successRate")}</h3>
                <p className="mt-1 text-xs text-muted-foreground">
                  {stats.total > 0
                    ? `${stats.total - stats.applied}/${stats.total}`
                    : "—"}
                </p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-5xl font-bold tracking-tight tabular-nums">{stats.rate}</span>
                  <span className="text-2xl font-semibold text-muted-foreground">%</span>
                </div>
                <div className="mt-4 h-2 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-primary transition-all"
                    style={{ width: `${stats.rate}%` }}
                  />
                </div>
                <div className="mt-auto pt-6">
                  <Button variant="outline" size="sm" className="w-full" asChild>
                    <Link to="/applications">{t("viewAll")}</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </section>
        </div>
      </main>
      <JobFormDialog open={open} onOpenChange={setOpen} editing={editing} />
    </>
  );
}
