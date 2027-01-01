/** Return a valid exercise count even when the input is empty or out of range. */
export function clampExerciseCount(value: number, max: number): number {
  if (!Number.isFinite(value) || !Number.isFinite(max) || max <= 0) return 0;
  return Math.min(Math.max(0, Math.trunc(value)), Math.trunc(max));
}

/** An empty course has no progress. The result always stays within 0–100%. */
export function progressPercentage(completed: number, total: number): number {
  if (!Number.isFinite(completed) || !Number.isFinite(total) || total <= 0) return 0;
  return Math.min(100, Math.max(0, (completed / total) * 100));
}
