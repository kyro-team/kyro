import * as React from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Image,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import MaskGroup from "@/components/MaskGroup";

// Optional: I have your screenshot uploaded in the workspace. If you want to use
// the paper texture instead of a gradient later, you can point an ImageBackground
// or Image to this local file path (the build system will convert the local path
// to a URL when packaging). Example local path available in the project:
// file:///mnt/data/Screenshot 2025-11-25 at 1.47.50 PM.png
// const paperTexture = { uri: 'file:///mnt/data/Screenshot 2025-11-25 at 1.47.50 PM.png' };

const { width } = Dimensions.get("window");
const H_PADDING = 20;

const CalmHomeScreen: React.FC = () => {
  return (
    <LinearGradient
      colors={["#e6e1d1", "#1f7d82"]}
      start={{ x: 0.5, y: 0 }}
      end={{ x: 0.5, y: 1 }}
      style={styles.background}
    >
      <SafeAreaView style={styles.safe}>
        {/* Background gradient that approximates the screenshot */}
        <View style={styles.container}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.greeting}>Hello Gabriella,</Text>
            <Text style={styles.subtext}>
              Looks like you have a pretty <Text style={styles.calm}>calm</Text>{" "}
              morning today.
            </Text>
          </View>

          {/* Calendar card */}
          <MaskGroup />
          {/* Spacer */}
          <View style={{ height: 28 }} />

          {/* Fill remaining space to push NAV to bottom */}
          <View style={{ flex: 1 }} />

          {/* Bottom navigation */}
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "transparent" },
  background: { flex: 1 },
  container: {
    flex: 1,
    paddingHorizontal: H_PADDING,
    paddingTop: 28,
  },

  /* Header */
  header: {
    marginBottom: 18,
  },
  greeting: {
    fontSize: 44,
    fontWeight: "900",
    color: "#3a1d0c",
    lineHeight: 52,
  },
  subtext: {
    marginTop: 8,
    fontSize: 18,
    color: "#250f02",
    width: width - H_PADDING * 2,
  },
  calm: {
    color: "#1b969f",
    fontWeight: "700",
  },

  /* Calendar card */
  calendarCard: {
    borderRadius: 28,
    backgroundColor: "rgba(33,99,102,0.9)",
    padding: 18,
    overflow: "hidden",
    // subtle shadow cross-platform
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.18,
    shadowRadius: 8,
    elevation: 6,
  },
  calendarTopStripe: {
    height: 8,
    backgroundColor: "#b34527",
    marginBottom: 16,
    borderRadius: 4,
  },
  calendarContent: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  eventSmall: {
    backgroundColor: "#f1edd8",
    padding: 12,
    borderRadius: 12,
    minWidth: 160,
    marginRight: 14,
    // shadow
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 4,
    elevation: 3,
  },
  eventTitle: { fontWeight: "700", color: "#3a1d0c", fontSize: 16 },
  eventTime: { marginTop: 6, color: "#3a1d0c", fontSize: 12 },

  eventLargeWrapper: { flex: 1, justifyContent: "center" },
  eventLarge: {
    backgroundColor: "rgba(241,237,216,0.95)",
    padding: 18,
    borderRadius: 10,
    alignSelf: "flex-start",
    minWidth: 220,
    // drop shadow
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 4,
  },
  eventTitleLarge: { fontWeight: "800", color: "#3a1d0c", fontSize: 18 },

  /* Suggestion bubble */
  suggestionWrapper: {
    marginTop: 18,
    alignItems: "center",
  },
  xButton: {
    position: "absolute",
    left: H_PADDING / 2,
    top: -12,
    zIndex: 30,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#f1edd8",
    alignItems: "center",
    justifyContent: "center",
    // small shadow for floating effect
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 4,
    elevation: 4,
  },
  xText: { fontSize: 20, color: "#3a1d0c", fontWeight: "800" },

  suggestionBubble: {
    width: "100%",
    backgroundColor: "rgba(241,237,216,0.9)",
    borderRadius: 28,
    paddingVertical: 26,
    paddingHorizontal: 26,
    alignItems: "center",
    // soft shadow
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.18,
    shadowRadius: 8,
    elevation: 6,
  },
  suggestionText: {
    fontSize: 20,
    fontWeight: "700",
    color: "#250f02",
    textAlign: "center",
  },

  letsTalkButton: {
    marginTop: 18,
    width: "70%",
    backgroundColor: "#f1edd8",
    paddingVertical: 14,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 4,
  },
  letsTalkText: { fontSize: 18, fontWeight: "800", color: "#3a1d0c" },

  /* Bottom nav */
  bottomNav: {
    height: 96,
    backgroundColor: "rgba(241,237,216,0.98)",
    borderRadius: 8,
    marginHorizontal: -H_PADDING,
    paddingHorizontal: H_PADDING,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    // shadow
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 10,
  },
  navItem: {
    alignItems: "center",
    width: (width - H_PADDING * 2) / 3,
    justifyContent: "center",
  },
  navCenter: { transform: [{ translateY: -6 }] },
  navIconPlaceholder: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: "#3a1d0c",
    marginBottom: 6,
  },
  homeIcon: { backgroundColor: "#1b969f", borderRadius: 6 },
  navLabel: { fontSize: 12, fontWeight: "800", color: "#3a1d0c" },
  homeLabel: { color: "#1b969f" },
});

export default CalmHomeScreen;

// import { Image } from 'expo-image';
// import { Platform, StyleSheet } from 'react-native';

// import { HelloWave } from '@/components/hello-wave';
// import ParallaxScrollView from '@/components/parallax-scroll-view';
// import { ThemedText } from '@/components/themed-text';
// import { ThemedView } from '@/components/themed-view';
// import { Link } from 'expo-router';

// export default function HomeScreen() {
//   return (
//     <ParallaxScrollView
//       headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
//       headerImage={
//         <Image
//           source={require('@/assets/images/partial-react-logo.png')}
//           style={styles.reactLogo}
//         />
//       }>
//       <ThemedView style={styles.titleContainer}>
//         <ThemedText type="title">Welcome!</ThemedText>
//         <HelloWave />
//       </ThemedView>
//       <ThemedView style={styles.stepContainer}>
//         <ThemedText type="subtitle">Step 1: Try it</ThemedText>
//         <ThemedText>
//           Edit <ThemedText type="defaultSemiBold">app/(tabs)/index.tsx</ThemedText> to see changes.
//           Press{' '}
//           <ThemedText type="defaultSemiBold">
//             {Platform.select({
//               ios: 'cmd + d',
//               android: 'cmd + m',
//               web: 'F12',
//             })}
//           </ThemedText>{' '}
//           to open developer tools.
//         </ThemedText>
//       </ThemedView>
//       <ThemedView style={styles.stepContainer}>
//         <Link href="/modal">
//           <Link.Trigger>
//             <ThemedText type="subtitle">Step 2: Explore</ThemedText>
//           </Link.Trigger>
//           <Link.Preview />
//           <Link.Menu>
//             <Link.MenuAction title="Action" icon="cube" onPress={() => alert('Action pressed')} />
//             <Link.MenuAction
//               title="Share"
//               icon="square.and.arrow.up"
//               onPress={() => alert('Share pressed')}
//             />
//             <Link.Menu title="More" icon="ellipsis">
//               <Link.MenuAction
//                 title="Delete"
//                 icon="trash"
//                 destructive
//                 onPress={() => alert('Delete pressed')}
//               />
//             </Link.Menu>
//           </Link.Menu>
//         </Link>

//         <ThemedText>
//           {`Tap the Explore tab to learn more about what's included in this starter app.`}
//         </ThemedText>
//       </ThemedView>
//       <ThemedView style={styles.stepContainer}>
//         <ThemedText type="subtitle">Step 3: Get a fresh start</ThemedText>
//         <ThemedText>
//           {`When you're ready, run `}
//           <ThemedText type="defaultSemiBold">npm run reset-project</ThemedText> to get a fresh{' '}
//           <ThemedText type="defaultSemiBold">app</ThemedText> directory. This will move the current{' '}
//           <ThemedText type="defaultSemiBold">app</ThemedText> to{' '}
//           <ThemedText type="defaultSemiBold">app-example</ThemedText>.
//         </ThemedText>
//       </ThemedView>
//     </ParallaxScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   titleContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 8,
//   },
//   stepContainer: {
//     gap: 8,
//     marginBottom: 8,
//   },
//   reactLogo: {
//     height: 178,
//     width: 290,
//     bottom: 0,
//     left: 0,
//     position: 'absolute',
//   },
// });
