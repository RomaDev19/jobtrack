import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Job, Language, Theme } from "./types";
import { LANG_KEY, THEME_KEY, getJobs, saveJobs } from "./storage";
import { translations, type TranslationKey } from "./i18n";

interface JobTrackContextValue {
  jobs: Job[];
  addJob: (data: Omit<Job, "id" | "createdAt">) => void;
  updateJob: (id: string, data: Omit<Job, "id" | "createdAt">) => void;
  deleteJob: (id: string) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  t: (key: TranslationKey) => string;
}

const JobTrackContext = createContext<JobTrackContextValue | null>(null);

export function JobTrackProvider({ children }: { children: ReactNode }) {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [language, setLanguage] = useState<Language>("en");
  const [theme, setTheme] = useState<Theme>("light");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setJobs(getJobs());
    const savedTheme = localStorage.getItem(THEME_KEY) as Theme | null;
    const savedLang = localStorage.getItem(LANG_KEY) as Language | null;
    if (savedTheme === "dark" || savedTheme === "light") setTheme(savedTheme);
    if (savedLang === "en" || savedLang === "uk") setLanguage(savedLang);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) saveJobs(jobs);
  }, [jobs, hydrated]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") root.classList.add("dark");
    else root.classList.remove("dark");
    if (hydrated) localStorage.setItem(THEME_KEY, theme);
  }, [theme, hydrated]);

  useEffect(() => {
    document.documentElement.lang = language;
    if (hydrated) localStorage.setItem(LANG_KEY, language);
  }, [language, hydrated]);

  const addJob = useCallback((data: Omit<Job, "id" | "createdAt">) => {
    setJobs((prev) => [
      { ...data, id: crypto.randomUUID(), createdAt: new Date().toISOString() },
      ...prev,
    ]);
  }, []);

  const updateJob = useCallback((id: string, data: Omit<Job, "id" | "createdAt">) => {
    setJobs((prev) => prev.map((j) => (j.id === id ? { ...j, ...data } : j)));
  }, []);

  const deleteJob = useCallback((id: string) => {
    setJobs((prev) => prev.filter((j) => j.id !== id));
  }, []);

  const t = useCallback(
    (key: TranslationKey) => translations[language][key] ?? translations.en[key],
    [language],
  );

  const value = useMemo<JobTrackContextValue>(
    () => ({ jobs, addJob, updateJob, deleteJob, language, setLanguage, theme, setTheme, t }),
    [jobs, addJob, updateJob, deleteJob, language, theme, t],
  );

  return <JobTrackContext.Provider value={value}>{children}</JobTrackContext.Provider>;
}

export function useJobTrack() {
  const ctx = useContext(JobTrackContext);
  if (!ctx) throw new Error("useJobTrack must be used within JobTrackProvider");
  return ctx;
}
