export type JobStatus = "Applied" | "Interview" | "Offer" | "Rejected";

export const JOB_STATUSES: JobStatus[] = ["Applied", "Interview", "Offer", "Rejected"];

export interface Job {
  id: string;
  company: string;
  position: string;
  location: string;
  salary: string;
  link: string;
  status: JobStatus;
  notes: string;
  createdAt: string;
}

export type Language = "en" | "uk";
export type Theme = "light" | "dark";
export type SortOrder = "newest" | "oldest";
