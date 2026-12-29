import { useSyncExternalStore } from "react";
import {
  explain, findTightHandoff, forecast, formatTime, PlannedEvent, suggestTime, toMinutes, toTime,
} from "./energy";

export { formatTime, toMinutes, toTime };

/** Sample "now" for the sample day below. */
export const CURRENT_TIME = "09:50";

/** An event plus everything Kyro works out about it (see energy.ts). */
export interface DayEvent extends PlannedEvent {
  kyroScore: number;
  note: string;
  warning: boolean;
  suggestion?: string;
}

// Sample day shared by Home, Plan and Reschedule. Only these inputs are made
// up: scores, warnings, reasons and suggested times are all calculated.
let planned: PlannedEvent[] = [
  { id: "1", start: "08:45", end: "09:45", title: "Product Design Review", location: "Zoom", usual: 85 },
  { id: "2", start: "10:00", end: "11:30", title: "Client Call", location: "Office", usual: 80 },
  { id: "3", start: "11:30", end: "12:00", title: "Hiring Interview", location: "Zoom", usual: 85 },
  { id: "4", start: "12:00", end: "13:00", title: "Coffee Chat w/ Song", location: "Blend", usual: 80 },
];

function describe(event: PlannedEvent): DayEvent {
  const result = forecast(event, planned);
  const upcoming = toMinutes(event.end) > toMinutes(CURRENT_TIME);
  const warning = upcoming && result.flagged;
  const better = warning ? suggestTime(event, planned, CURRENT_TIME) : null;
  return {
    ...event,
    kyroScore: result.score,
    warning,
    note: `This usually leaves you around ${event.usual}. ${explain(result)}`,
    suggestion: better ? `Move it to ${formatTime(better.start)} and it could be ${better.forecast.score}.` : undefined,
  };
}

let events = planned.map(describe);

const listeners = new Set<() => void>();
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

function update(next: PlannedEvent[]) {
  planned = [...next].sort((a, b) => toMinutes(a.start) - toMinutes(b.start));
  events = planned.map(describe);
  listeners.forEach((l) => l());
}

export const useTodayEvents = () => useSyncExternalStore(subscribe, () => events);

export const rescheduleEvent = (id: string, change: { start?: string; end?: string }) =>
  update(planned.map((e) => (e.id === id ? { ...e, ...change } : e)));

export const removeEvent = (id: string) => update(planned.filter((e) => e.id !== id));

const COUNT = ["no", "one", "two", "three", "four", "five", "six"];
const END_EARLY = 10;

export interface DaySuggestion {
  id: string;
  text: string;
  actionLabel: string;
  eventId: string;
  /** Set when Kyro can make the change itself; otherwise it opens Reschedule */
  newEnd?: string;
}

/** Suggestions only ever talk about events that are really in the day. */
export function suggestionsFor(day: DayEvent[]): DaySuggestion[] {
  const list: DaySuggestion[] = [];
  const flagged = day.find((e) => e.warning);
  const better = flagged && suggestTime(flagged, day, CURRENT_TIME);
  if (flagged && better) {
    const before = forecast(flagged, day).earlierCount;
    list.push({
      id: `move-${flagged.id}`,
      eventId: flagged.id,
      text: `You've got ${COUNT[before] ?? before} ${before === 1 ? "event" : "events"} before ${flagged.title}. Do you want to reschedule it to ${formatTime(better.start)}?`,
      actionLabel: "Reschedule",
    });
  }
  const tight = findTightHandoff(day, CURRENT_TIME);
  if (tight) {
    list.push({
      id: `early-${tight.event.id}`,
      eventId: tight.event.id,
      text: `${tight.event.title} runs straight into ${tight.next.title}. Do you want to end it ${END_EARLY} minutes early?`,
      actionLabel: "End early",
      newEnd: toTime(toMinutes(tight.event.end) - END_EARLY),
    });
  }
  return list;
}

export const formatRange = (e: { start: string; end: string }) =>
  `${formatTime(e.start)} – ${formatTime(e.end)}`;

export const formatPlace = (location: string) =>
  location === "Zoom" ? "on Zoom" : location === "Office" ? "at the Office" : `at ${location}`;

/** A day feels busy once something needs attention or it is packed. */
export const isBusy = (list: DayEvent[]) => list.length > 4 || list.some((e) => e.warning);
