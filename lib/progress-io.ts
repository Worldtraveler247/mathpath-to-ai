import type { UserProgress } from "@/types/progress";

const SCHEMA_VERSION = 1;

interface ProgressExport {
  schema: "mathpath-progress";
  version: number;
  exportedAt: string;
  data: UserProgress;
}

export function serializeProgress(progress: UserProgress): string {
  const payload: ProgressExport = {
    schema: "mathpath-progress",
    version: SCHEMA_VERSION,
    exportedAt: new Date().toISOString(),
    data: progress,
  };
  return JSON.stringify(payload, null, 2);
}

export class ProgressImportError extends Error {}

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

export function parseProgress(raw: string): UserProgress {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new ProgressImportError("File is not valid JSON.");
  }
  if (!isRecord(parsed)) {
    throw new ProgressImportError("Top-level payload must be an object.");
  }
  if (parsed["schema"] !== "mathpath-progress") {
    throw new ProgressImportError(
      "Not a MathPath progress export (missing schema marker).",
    );
  }
  if (parsed["version"] !== SCHEMA_VERSION) {
    throw new ProgressImportError(
      `Unsupported schema version (got ${parsed["version"]}, expected ${SCHEMA_VERSION}).`,
    );
  }
  const data = parsed["data"];
  if (!isRecord(data)) {
    throw new ProgressImportError("Payload missing 'data' object.");
  }
  const completedLessons = data["completedLessons"];
  const streak = data["streak"];
  const stageMastery = data["stageMastery"];
  const videoStarted = data["videoStarted"];
  if (
    !isRecord(completedLessons) ||
    !isRecord(streak) ||
    !isRecord(stageMastery) ||
    !isRecord(videoStarted)
  ) {
    throw new ProgressImportError("Payload data has the wrong shape.");
  }
  const currentLessonId =
    typeof data["currentLessonId"] === "string" ||
    data["currentLessonId"] === null
      ? (data["currentLessonId"] as string | null)
      : null;
  return {
    completedLessons:
      completedLessons as UserProgress["completedLessons"],
    currentLessonId,
    streak: streak as unknown as UserProgress["streak"],
    stageMastery: stageMastery as unknown as UserProgress["stageMastery"],
    videoStarted: videoStarted as UserProgress["videoStarted"],
  };
}
