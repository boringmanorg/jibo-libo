export interface RankSnapshot {
  captured_at: string;
  position: number | null;
}

const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

/** Three falls require four ranked Mondays; gaps and unknown ranks break the streak. */
export function hasSustainedMondayDecline(current: RankSnapshot, history: readonly RankSnapshot[]): boolean {
  const currentTime = new Date(current.captured_at);
  if (!Number.isFinite(currentTime.getTime()) || currentTime.getUTCDay() !== 1) return false;
  const monday = Date.UTC(currentTime.getUTCFullYear(), currentTime.getUTCMonth(), currentTime.getUTCDate());
  const latestByDay = new Map<number, RankSnapshot>();
  for (const snapshot of history) {
    const time = new Date(snapshot.captured_at);
    if (!Number.isFinite(time.getTime()) || time.getUTCDay() !== 1) continue;
    const day = Date.UTC(time.getUTCFullYear(), time.getUTCMonth(), time.getUTCDate());
    if (day >= monday || day < monday - 3 * WEEK_MS) continue;
    const existing = latestByDay.get(day);
    if (!existing || time.getTime() > new Date(existing.captured_at).getTime()) latestByDay.set(day, snapshot);
  }
  let newer = current.position;
  for (let week = 1; week <= 3; week++) {
    const older = latestByDay.get(monday - week * WEEK_MS)?.position;
    if (newer == null || older == null || !Number.isFinite(newer) || !Number.isFinite(older) || older < 1 || newer <= older) return false;
    newer = older;
  }
  return true;
}