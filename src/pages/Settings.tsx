import { Moon, RotateCcw, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type SettingsProps = {
  darkMode: boolean;
  onToggleDarkMode: () => void;
  onReset: () => void;
};

export function Settings({ darkMode, onToggleDarkMode, onReset }: SettingsProps) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Appearance</CardTitle>
          <CardDescription>Dark mode is enabled by default and saved locally.</CardDescription>
        </CardHeader>
        <CardContent className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-secondary text-primary">
              {darkMode ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            </div>
            <div>
              <p className="font-semibold">{darkMode ? "Dark mode" : "Light mode"}</p>
              <p className="text-sm text-muted-foreground">Stored in localStorage.</p>
            </div>
          </div>
          <Button variant="secondary" onClick={onToggleDarkMode}>
            Toggle
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Demo Data</CardTitle>
          <CardDescription>Restore the polished starter habits and sample history.</CardDescription>
        </CardHeader>
        <CardContent>
          <Button variant="outline" onClick={onReset}>
            <RotateCcw className="h-4 w-4" />
            Reset sample data
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
