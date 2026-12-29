import React from "react";
import { StyleSheet, Text, useWindowDimensions, View } from "react-native";
import { DayEvent, toMinutes } from "../../data/today";
import { FONT_FAMILIES } from "../../theme";

const GAP = 4; // visible space between back-to-back events

interface DayTimelineProps<E extends Pick<DayEvent, "id" | "start" | "end">> {
  events: E[];
  /** Height of one minute, so an hour is always the same size */
  minuteHeight: number;
  /** Space on the left for hour labels */
  gutter: number;
  labelColor: string;
  now?: { time: string; color: string; label?: string; bleed?: number };
  renderEvent: (event: E, height: number) => React.ReactNode;
}

/** Overlapping events share the width instead of covering each other. */
function placeEvents<E extends Pick<DayEvent, "id" | "start" | "end">>(events: E[]) {
  const sorted = events
    .map((event) => ({ event, start: toMinutes(event.start), end: toMinutes(event.end), lane: 0, lanes: 1 }))
    .sort((a, b) => a.start - b.start || a.end - b.end);
  let group: typeof sorted = [];
  let groupEnd = -1;
  const closeGroup = () => {
    const lanes = Math.max(1, ...group.map((p) => p.lane + 1));
    group.forEach((p) => (p.lanes = lanes));
  };
  sorted.forEach((p) => {
    if (p.start >= groupEnd) {
      closeGroup();
      group = [];
    }
    const taken = group.filter((o) => o.end > p.start).map((o) => o.lane);
    while (taken.includes(p.lane)) p.lane++;
    group.push(p);
    groupEnd = Math.max(groupEnd, p.end);
  });
  closeGroup();
  return sorted;
}

const hourLabel = (minutes: number) => {
  const hour = Math.floor(minutes / 60) % 24;
  return `${hour % 12 || 12}${hour >= 12 ? "pm" : "am"}`;
};

/** A day drawn to scale: position is the start time, height is the duration. */
export function DayTimeline<E extends Pick<DayEvent, "id" | "start" | "end">>({
  events, minuteHeight, gutter, labelColor, now, renderEvent,
}: DayTimelineProps<E>) {
  // Larger text needs a larger scale, or short events would clip
  const scale = minuteHeight * Math.max(1, useWindowDimensions().fontScale);
  if (events.length === 0) return null;

  const placed = placeEvents(events);
  const from = placed[0].start;
  const to = Math.max(...placed.map((p) => p.end));
  const y = (minutes: number) => (minutes - from) * scale;
  const nowAt = now ? toMinutes(now.time) : -1;
  const showNow = nowAt >= from && nowAt <= to;

  const hours: number[] = [];
  for (let h = Math.ceil(from / 60) * 60; h <= to; h += 60) hours.push(h);

  return (
    <View style={{ height: y(to) }}>
      {hours.map((h) => (
        <Text
          key={h}
          style={[styles.hour, { top: y(h) - 8, width: gutter, color: labelColor }]}
          accessible={false}
        >
          {hourLabel(h)}
        </Text>
      ))}
      <View style={[styles.events, { left: gutter }]}>
        {placed.map(({ event, start, end, lane, lanes }) => {
          const height = (end - start) * scale - GAP;
          return (
            <View
              key={event.id}
              style={{
                position: "absolute",
                top: y(start) + GAP / 2,
                height,
                left: `${(lane / lanes) * 100}%`,
                width: `${100 / lanes}%`,
                paddingRight: lane < lanes - 1 ? GAP : 0,
              }}
            >
              {renderEvent(event, height)}
            </View>
          );
        })}
      </View>
      {now && showNow && (
        <View
          pointerEvents="none"
          style={[styles.now, { top: y(nowAt) - 8, marginHorizontal: -(now.bleed ?? 0) }]}
          accessibilityLabel="Current time"
        >
          {now.label && (
            <Text style={[styles.nowLabel, { width: gutter, marginLeft: now.bleed ?? 0, color: now.color }]}>
              {now.label}
            </Text>
          )}
          <View style={[styles.nowLine, { backgroundColor: now.color }]} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  events: { position: "absolute", top: 0, bottom: 0, right: 0 },
  hour: { position: "absolute", left: 0, fontSize: 12, lineHeight: 16, fontFamily: FONT_FAMILIES.dmSansSemiBold },
  now: { position: "absolute", left: 0, right: 0, height: 16, flexDirection: "row", alignItems: "center" },
  nowLabel: { fontSize: 12, lineHeight: 16, fontFamily: FONT_FAMILIES.dmSansBold },
  nowLine: { flex: 1, height: 3 },
});
