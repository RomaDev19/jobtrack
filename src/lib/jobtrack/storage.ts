import type { Job } from "./types";

const JOBS_KEY = "jobtrack_jobs";
export const THEME_KEY = "jobtrack_theme";
export const LANG_KEY = "jobtrack_language";

export function getJobs(): Job[] {
  if (typeof window === "undefined") return [];
  const data = window.localStorage.getItem(JOBS_KEY);
  if (!data) return [];
  try {
    return JSON.parse(data) as Job[];
  } catch {
    return [];
  }
}

export function saveJobs(jobs: Job[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(JOBS_KEY, JSON.stringify(jobs));
}
