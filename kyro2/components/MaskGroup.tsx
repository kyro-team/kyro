// import React from "react";
// import { View, Text, StyleSheet } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";
// import { BlurView } from "expo-blur";

// const MaskGroup: React.FC = () => {
//   const events = [
//     { title: "Breakfast w/ Jamie", start: "10:00", end: "11:00" },
//     { title: "San Francisco Art’s Festival", start: "10:30", end: "13:00" },
//   ];
//   function getEventHeight(start: string, end: string) {
//     // Parse times to minutes
//     const [startH, startM] = start.split(":").map(Number);
//     const [endH, endM] = end.split(":").map(Number);
//     const startTotal = startH * 60 + startM;
//     const endTotal = endH * 60 + endM;
//     const minutes = Math.max(endTotal - startTotal, 30); // at least 30 mins

//     // Map minutes to pixels — adjust ratio here!
//     return Math.round((minutes / 30) * 34); // every 30 mins = 34px
//   }

//   return (
//     <SafeAreaView style={styles.container}>
//       <View style={styles.calendarCard}>
//         {/* Top event with blur */}
//         <View style={[styles.eventCard, styles.eventCardTop]}>
//           <Text style={styles.eventTitle}>Breakfast w/ Jamie</Text>
//           <Text style={styles.eventTime}>10:00 – 11:00</Text>
//         </View>
//         {/* Bottom event with blur */}
//         <View style={[styles.eventCard, styles.eventCardBottom]}>
//           <Text style={styles.eventTitle}>San Francisco Art’s Festival</Text>
//           <Text style={styles.eventTime}>10:30am – 1:00pm</Text>
//         </View>
//       </View>
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     paddingHorizontal: 20,
//   },
//   calendarCard: {
//     position: "relative",
//     backgroundColor: "#207b82",
//     borderRadius: 40,
//     paddingBottom: 90, // tall enough for cards to overlap
//     overflow: "hidden",
//     shadowColor: "#000",
//     shadowOpacity: 0.18,
//     shadowRadius: 6,
//     shadowOffset: { width: 0, height: 4 },
//     elevation: 5,
//     minHeight: "50%",
//   },
//   eventCard: {
//     backgroundColor: "rgba(241, 237, 216, 0.86)",
//     position: "absolute",
//     borderRadius: 16,
//     padding: 16,
//     shadowColor: "#000",
//     shadowOpacity: 0.12,
//     shadowRadius: 4,
//     shadowOffset: { width: 0, height: 2 },
//     elevation: 3,
//     paddingBottom: 40,
//     width: "100%", // adjust as needed
//   },
//   eventCardTop: {
//     top: 8,
//     left: 20,
//     zIndex: 2,
//   },
//   eventCardBottom: {
//     top: 80,
//     left: 120,
//     zIndex: 1,
//   },
//   eventTitle: {
//     fontSize: 16,
//     fontWeight: "700",
//     color: "#250F02",
//   },
//   eventTime: {
//     fontSize: 12,
//     fontWeight: "500",
//     color: "#250F02",
//     marginTop: 4,
//   },
// });

// export default MaskGroup;
import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ShadowView } from "react-native-inner-shadow";

const events = [
  { title: "Breakfast w/ Jamie", start: "10:00", end: "11:00" },
  { title: "San Francisco Art’s Festival", start: "10:30", end: "13:00" },
  { title: "Lunch", start: "13:00", end: "14:00" },
];

function getEventHeight(start: string, end: string) {
  const [startH, startM] = start.split(":").map(Number);
  const [endH, endM] = end.split(":").map(Number);
  const startTotal = startH * 60 + startM;
  const endTotal = endH * 60 + endM;
  const minutes = Math.max(endTotal - startTotal, 30); // at least 30 mins
  // Example: every 30 mins = 34px
  return Math.round((minutes / 30) * 50);
}

function timeToMinutes(time: string) {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

const MaskGroup: React.FC = () => {
  // Reference start time (first event)
  const baseStartMin = timeToMinutes(events[0].start);
  const verticalGap = 12; // gap between events

  return (
    <SafeAreaView style={styles.container}>
      <ShadowView
        inset
        backgroundColor="#f0f0f0"
        shadowColor="#00000066"
        shadowOffset={{ width: 3, height: 3 }}
        shadowBlur={5}
        style={styles.calendarCard}
      >
        {events.map((event, idx) => {
          const eventStartMin = timeToMinutes(event.start);
          const height = getEventHeight(event.start, event.end);

          // Compute top offset relative to the earliest event's start time
          const diffFromBase = eventStartMin - baseStartMin;
          // e.g., If diff = 30, and every 30 min is 50px, then shift by 50px
          const top = diffFromBase * (50 / 30) + idx * verticalGap;

          let left = 16;
          // Optional: If this event starts before the previous ends (overlap), shift right
          if (idx > 0 && eventStartMin < timeToMinutes(events[idx - 1].end)) {
            left += 32;
          }

          const style = [
            styles.eventCard,
            {
              top,
              left,
              zIndex: events.length - idx,
              height,
            },
          ];

          return (
            <View key={event.title} style={style}>
              <Text style={styles.eventTitle}>{event.title}</Text>
              <Text style={styles.eventTime}>
                {event.start} – {event.end}
              </Text>
            </View>
          );
        })}
      </ShadowView>
    </SafeAreaView>
  );
};

export default MaskGroup;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
  calendarCard: {
    position: "relative",
    backgroundColor: "#207b82",
    borderRadius: 40,
    paddingBottom: 90,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.18,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
    minHeight: "50%",
  },
  eventCard: {
    position: "absolute",
    backgroundColor: "rgba(241, 237, 216, 0.86)",
    borderRadius: 16,
    padding: 16,
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
    width: "100%", // adjust or set to '100%' if you want full width
  },
  eventTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#250F02",
  },
  eventTime: {
    fontSize: 12,
    fontWeight: "500",
    color: "#250F02",
    marginTop: 4,
  },
});
