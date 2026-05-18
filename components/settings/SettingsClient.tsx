"use client";

import { useRef, useState } from "react";
import { AlertTriangle, Check, Download, RotateCcw, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { parseProgress, ProgressImportError, serializeProgress } from "@/lib/progress-io";
import { useProgressStore } from "@/stores/useProgressStore";
import { useHasHydrated } from "@/hooks/useProgress";

export function SettingsClient() {
  const hasHydrated = useHasHydrated();
  const completedCount = useProgressStore(
    (s) => Object.keys(s.completedLessons).length,
  );
  const streakLongest = useProgressStore((s) => s.streak.longest);
  const masteredStages = useProgressStore((s) =>
    Object.values(s.stageMastery).filter((m) => m.passed).length,
  );
  const resetAll = useProgressStore((s) => s.resetAll);
  const loadProgress = useProgressStore((s) => s.loadProgress);

  const [resetOpen, setResetOpen] = useState(false);
  const [importMessage, setImportMessage] = useState<
    { type: "ok" | "error"; text: string } | null
  >(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  function handleExport() {
    const state = useProgressStore.getState();
    const json = serializeProgress({
      completedLessons: state.completedLessons,
      currentLessonId: state.currentLessonId,
      streak: state.streak,
      stageMastery: state.stageMastery,
      videoStarted: state.videoStarted,
    });
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `mathpath-progress-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function handleImportClick() {
    fileInputRef.current?.click();
  }

  async function handleFileSelected(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const progress = parseProgress(text);
      loadProgress(progress);
      setImportMessage({ type: "ok", text: "Progress restored successfully." });
    } catch (err) {
      const message =
        err instanceof ProgressImportError
          ? err.message
          : "Failed to read the file.";
      setImportMessage({ type: "error", text: message });
    } finally {
      e.target.value = "";
    }
  }

  return (
    <div className="mt-8 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Progress snapshot</CardTitle>
        </CardHeader>
        <CardContent>
          {hasHydrated ? (
            <dl className="grid grid-cols-3 gap-4 text-sm">
              <div>
                <dt className="text-xs text-muted-foreground">Lessons complete</dt>
                <dd className="mt-1 text-2xl font-semibold tabular-nums">
                  {completedCount}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Stages mastered</dt>
                <dd className="mt-1 text-2xl font-semibold tabular-nums">
                  {masteredStages}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Longest streak</dt>
                <dd className="mt-1 text-2xl font-semibold tabular-nums">
                  {streakLongest}
                </dd>
              </div>
            </dl>
          ) : (
            <div className="h-16 animate-pulse rounded bg-muted/30" />
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Backup and restore</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Progress lives only in this browser's localStorage. Clearing browser
            data or switching devices wipes it. Export a JSON snapshot
            occasionally as insurance.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button onClick={handleExport} variant="outline" size="sm">
              <Download className="mr-2 h-4 w-4" />
              Export progress
            </Button>
            <Button onClick={handleImportClick} variant="outline" size="sm">
              <Upload className="mr-2 h-4 w-4" />
              Import progress
            </Button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              className="hidden"
              onChange={handleFileSelected}
            />
          </div>
          {importMessage ? (
            <div
              className={
                importMessage.type === "ok"
                  ? "mt-3 inline-flex items-center gap-2 rounded-md border border-success/40 bg-success/5 px-3 py-2 text-sm text-success"
                  : "mt-3 inline-flex items-center gap-2 rounded-md border border-destructive/40 bg-destructive/5 px-3 py-2 text-sm text-destructive"
              }
              role="status"
            >
              {importMessage.type === "ok" ? (
                <Check className="h-4 w-4" />
              ) : (
                <AlertTriangle className="h-4 w-4" />
              )}
              {importMessage.text}
            </div>
          ) : null}
        </CardContent>
      </Card>

      <Card className="border-destructive/30">
        <CardHeader>
          <CardTitle className="text-base text-destructive">
            Danger zone
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Reset clears every completion, streak, and mastery attempt. This
            cannot be undone (export first if you want a backup).
          </p>
          <Button
            onClick={() => setResetOpen(true)}
            variant="destructive"
            size="sm"
            className="mt-4"
          >
            <RotateCcw className="mr-2 h-4 w-4" />
            Reset all progress
          </Button>
        </CardContent>
      </Card>

      <Dialog open={resetOpen} onOpenChange={setResetOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reset all progress?</DialogTitle>
            <DialogDescription>
              This wipes every completed lesson, your streak, and every mastery
              exam attempt. Stages 2 through 6 will re-lock. Export your
              progress first if you want a backup.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setResetOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() => {
                resetAll();
                setResetOpen(false);
              }}
            >
              Yes, reset everything
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
