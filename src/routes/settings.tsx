import { createFileRoute } from "@tanstack/react-router";
import { Moon, Sun, Languages } from "lucide-react";
import { Topbar } from "@/components/jobtrack/Topbar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useJobTrack } from "@/lib/jobtrack/context";

export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "Settings — JobTrack" },
      { name: "description", content: "Personalize JobTrack: switch theme or interface language." },
    ],
  }),
  component: SettingsPage,
});

function SettingsPage() {
  const { theme, setTheme, language, setLanguage, t } = useJobTrack();
  return (
    <>
      <Topbar title={t("settingsTitle")} subtitle={t("settingsSubtitle")} />
      <main className="flex-1 px-4 py-6 md:px-6 md:py-8">
        <div className="mx-auto max-w-3xl space-y-4">
          <Card className="border-border/60">
            <CardContent className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 p-5">
              <div className="min-w-0">
                <h3 className="text-sm font-semibold">{t("appearance")}</h3>
                <p className="text-xs text-muted-foreground">{t("appearanceDesc")}</p>
              </div>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant={theme === "light" ? "default" : "outline"}
                  onClick={() => setTheme("light")}
                  className="gap-1.5"
                >
                  <Sun className="h-4 w-4" />
                  {t("lightTheme")}
                </Button>
                <Button
                  size="sm"
                  variant={theme === "dark" ? "default" : "outline"}
                  onClick={() => setTheme("dark")}
                  className="gap-1.5"
                >
                  <Moon className="h-4 w-4" />
                  {t("darkTheme")}
                </Button>
              </div>
            </CardContent>
          </Card>
          <Card className="border-border/60">
            <CardContent className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 p-5">
              <div className="min-w-0">
                <h3 className="text-sm font-semibold">{t("language")}</h3>
                <p className="text-xs text-muted-foreground">{t("languageDesc")}</p>
              </div>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant={language === "en" ? "default" : "outline"}
                  onClick={() => setLanguage("en")}
                  className="gap-1.5"
                >
                  <Languages className="h-4 w-4" />
                  English
                </Button>
                <Button
                  size="sm"
                  variant={language === "uk" ? "default" : "outline"}
                  onClick={() => setLanguage("uk")}
                  className="gap-1.5"
                >
                  <Languages className="h-4 w-4" />
                  Українська
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </>
  );
}
