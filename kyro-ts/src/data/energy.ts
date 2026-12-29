/**
 * The Kyro score: how much energy an event is likely to leave you with,
 * from 0 (drained) to 100 (energized).
 *
 *   score = how it usually leaves you
 *         - 1 point per 12 minutes already scheduled earlier that day
 *         - 1 point per 11 minutes of "strain" (time spent without a real break)
 *         - 15 points if it overlaps something else
 *
 * A 90 minute break clears all strain; shorter breaks clear part of it.
 */
export interface PlannedEvent {
  id: string;
  start: string; // 24h "HH:MM"
  end: string;
  title: string;
  location: string;
  /** Energy this kind of event usually leaves you with, 0-100 */
  usual: number;
}

export const FULL_BREAK = 90;
const MINUTES_PER_LOAD_POINT = 12;
const MINUTES_PER_STRAIN_POINT = 11;
const OVERLAP_POINTS = 15;
/** Flag an event once its place in the day costs it this many points */
const FLAG_AT = 26;
/** Don't suggest a move for less than this */
const WORTH_MOVING = 5;
const STEP = 15;
const LATEST_END = 20 * 60;

export function toMinutes(time: string) {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

export const toTime = (minutes: number) =>
  `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;

export function formatTime(time: string) {
  const [h, m] = time.split(":").map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, "0")}${h >= 12 ? "pm" : "am"}`;
}

export function formatDuration(minutes: number) {
  if (minutes < 60 || minutes === FULL_BREAK) return `${minutes} minutes`;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  const label = hours === 1 ? "1 hour" : `${hours} hours`;
  return rest ? `${label} ${rest} minutes` : label;
}

export const overlaps = (a: { start: string; end: string }, b: { start: string; end: string }) =>
  toMinutes(a.start) < toMinutes(b.end) && toMinutes(b.start) < toMinutes(a.end);

export interface Forecast {
  score: number;
  /** Points lost to when it happens, not to what it is */
  cost: number;
  flagged: boolean;
  earlierCount: number;
  /** Free minutes since the event before it; null if it comes first */
  breakBefore: number | null;
  clashes: PlannedEvent[];
}

/** Forecast one event given everything else that day. */
export function forecast(event: PlannedEvent, day: PlannedEvent[]): Forecast {
  const start = toMinutes(event.start);
  const others = day.filter((e) => e.id !== event.id);
  const clashes = others.filter((e) => overlaps(e, event));
  const earlier = others
    .filter((e) => toMinutes(e.start) < start)
    .sort((a, b) => toMinutes(a.start) - toMinutes(b.start));

  let load = 0;
  let strain = 0;
  let freeFrom: number | null = null;
  const rest = (until: number) => {
    if (freeFrom === null) return;
    strain *= 1 - Math.min(FULL_BREAK, Math.max(0, until - freeFrom)) / FULL_BREAK;
  };
  for (const e of earlier) {
    const from = toMinutes(e.start);
    const to = Math.min(toMinutes(e.end), start);
    rest(from);
    // Count overlapping time once
    const minutes = Math.max(0, to - Math.max(from, freeFrom ?? from));
    load += minutes;
    strain += minutes;
    freeFrom = Math.max(freeFrom ?? to, to);
  }
  rest(start);

  const cost =
    load / MINUTES_PER_LOAD_POINT +
    strain / MINUTES_PER_STRAIN_POINT +
    (clashes.length ? OVERLAP_POINTS : 0);

  return {
    score: Math.round(Math.min(100, Math.max(0, event.usual - cost))),
    cost,
    flagged: cost >= FLAG_AT,
    earlierCount: earlier.length,
    breakBefore: freeFrom === null ? null : start - freeFrom,
    clashes,
  };
}

/** One plain sentence saying why the score is what it is. */
export function explain(f: Forecast) {
  if (f.clashes.length) return `It overlaps ${f.clashes[0].title}.`;
  if (f.breakBefore === null) return "It's your first event, so you start fresh.";
  const after = f.earlierCount === 1 ? "one event" : `${f.earlierCount} events`;
  if (f.breakBefore === 0) return `It comes after ${after}, with no break right before it.`;
  return `You get ${formatDuration(f.breakBefore)} free after ${after}.`;
}

/**
 * The earliest free time today with the best score, or null if moving
 * the event wouldn't make a real difference.
 */
export function suggestTime(event: PlannedEvent, day: PlannedEvent[], now: string) {
  const length = toMinutes(event.end) - toMinutes(event.start);
  let best: { start: string; end: string; forecast: Forecast } | null = null;
  const first = Math.ceil(toMinutes(now) / STEP) * STEP;
  for (let from = first; from + length <= LATEST_END; from += STEP) {
    const moved = { ...event, start: toTime(from), end: toTime(from + length) };
    const f = forecast(moved, day);
    if (f.clashes.length) continue;
    if (!best || f.score > best.forecast.score) best = { start: moved.start, end: moved.end, forecast: f };
  }
  return best && best.forecast.score - forecast(event, day).score >= WORTH_MOVING ? best : null;
}

/** The longest upcoming event that runs straight into another one. */
export function findTightHandoff(day: PlannedEvent[], now: string) {
  return day
    .filter((e) => toMinutes(e.end) > toMinutes(now) && toMinutes(e.end) - toMinutes(e.start) >= 60)
    .map((event) => ({ event, next: day.find((o) => o.id !== event.id && o.start === event.end) }))
    .filter((pair): pair is { event: PlannedEvent; next: PlannedEvent } => !!pair.next)
    .sort(
      (a, b) =>
        toMinutes(b.event.end) - toMinutes(b.event.start) - (toMinutes(a.event.end) - toMinutes(a.event.start))
    )[0];
}
