import { useState } from "react";
import { Bell, BellOff, Download, Moon, RotateCcw, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { CompletionHistory, CompletionNotes, Habit } from "@/types";

type SettingsProps = {
  darkMode: boolean;
  onToggleDarkMode: () => void;
  onReset: () => void;
  notificationsEnabled: boolean;
  onToggleNotifications: () => void;
  onSetReminderForAll: (time: string) => void;
  habits: Habit[];
  history: CompletionHistory;
  notes: CompletionNotes;
};

export function Settings({ darkMode, onToggleDarkMode, onReset, notificationsEnabled, onToggleNotifications, onSetReminderForAll, habits, history, notes }: SettingsProps) {
  const [bulkTime, setBulkTime] = useState("");
  const [permissionStatus, setPermissionStatus] = useState<NotificationPermission | "unsupported">(
    typeof Notification !== "undefined" ? Notification.permission : "unsupported",
  );

  async function requestPermission() {
    if (typeof Notification === "undefined") return;
    const result = await Notification.requestPermission();
    setPermissionStatus(result);
    if (result === "granted" && !notificationsEnabled) {
      onToggleNotifications();
    }
  }

  function exportData() {
    const payload = { habits, history, notes, exportedAt: new Date().toISOString() };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `momentum-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  const permissionLabel: Record<string, string> = {
    granted: "Granted",
    denied: "Denied — enable in browser settings",
    default: "Not yet requested",
    unsupported: "Not supported in this browser",
  };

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
          <Button variant="secondary" onClick={onToggleDarkMode}>Toggle</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Reminders</CardTitle>
          <CardDescription>Get notified when it's time for a habit. Set a reminder time on each habit.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-secondary text-primary">
                {notificationsEnabled ? <Bell className="h-5 w-5" /> : <BellOff className="h-5 w-5" />}
              </div>
              <div>
                <p className="font-semibold">{notificationsEnabled ? "Reminders on" : "Reminders off"}</p>
                <p className="text-sm text-muted-foreground">Permission: {permissionLabel[permissionStatus]}</p>
              </div>
            </div>
            {permissionStatus === "granted" ? (
              <Button variant="secondary" onClick={onToggleNotifications}>
                {notificationsEnabled ? "Disable" : "Enable"}
              </Button>
            ) : (
              <Button variant="secondary" onClick={requestPermission} disabled={permissionStatus === "denied" || permissionStatus === "unsupported"}>
                Allow
              </Button>
            )}
          </div>
          {permissionStatus === "denied" && (
            <p className="rounded-xl bg-destructive/10 px-3 py-2 text-xs text-destructive">
              Notifications are blocked. Open your browser's site settings and allow notifications for this site.
            </p>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Bulk Reminder</CardTitle>
          <CardDescription>Set the same reminder time for all {habits.length} habits at once.</CardDescription>
        </CardHeader>
        <CardContent className="flex items-center gap-3">
          <Input
            type="time"
            value={bulkTime}
            onChange={(e) => setBulkTime(e.target.value)}
            className="w-36"
          />
          <Button
            variant="secondary"
            disabled={!bulkTime}
            onClick={() => { onSetReminderForAll(bulkTime); setBulkTime(""); }}
          >
            Apply to all
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Export Data</CardTitle>
          <CardDescription>Download all your habits, history, and notes as a JSON backup.</CardDescription>
        </CardHeader>
        <CardContent>
          <Button variant="outline" onClick={exportData}>
            <Download className="h-4 w-4" />
            Download backup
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
