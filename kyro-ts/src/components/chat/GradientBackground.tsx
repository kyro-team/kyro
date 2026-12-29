import React, { useEffect } from "react";
import { StyleSheet, View, ViewStyle } from "react-native";
import { SvgXml } from "react-native-svg";
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from "react-native-reanimated";
import { Grain, PaperBackground } from "../layout/PaperBackground";
import { leftFace, rightFace } from "./faces";

/**
 * idle      two still faces
 * listening the right-hand face (Kyro) breathes with a soft glow
 * thinking  the glow blooms outwards while Kyro works
 */
export type FaceMood = "idle" | "listening" | "thinking";

interface GradientBackgroundProps {
  children: React.ReactNode;
  mood?: FaceMood;
  /** Softens the faces behind screens full of cards */
  faint?: boolean;
  style?: ViewStyle;
}

export const GradientBackground: React.FC<GradientBackgroundProps> = ({
  children,
  mood = "idle",
  faint = false,
  style,
}) => {
  const reduceMotion = useReducedMotion();
  const glow = useSharedValue(0);
  const bloom = useSharedValue(1);

  useEffect(() => {
    const ease = Easing.inOut(Easing.ease);
    if (mood === "listening") {
      bloom.value = withTiming(1, { duration: 400 });
      // Never fades out fully, so it always reads as "still listening"
      glow.value = reduceMotion
        ? 0.8
        : withSequence(
            withTiming(0.5, { duration: 400 }),
            withRepeat(withTiming(1, { duration: 1500, easing: ease }), -1, true)
          );
    } else if (mood === "thinking") {
      glow.value = withTiming(1, { duration: 500 });
      bloom.value = reduceMotion
        ? 1.3
        : withRepeat(withTiming(1.7, { duration: 2200, easing: ease }), -1, true);
    } else {
      glow.value = withTiming(0, { duration: 400 });
      bloom.value = withTiming(1, { duration: 400 });
    }
  }, [mood, reduceMotion, glow, bloom]);

  const glowStyle = useAnimatedStyle(() => ({
    opacity: glow.value,
    transform: [{ scale: bloom.value }],
  }));

  return (
    <PaperBackground variant="reflect" style={style}>
      <View style={[StyleSheet.absoluteFill, styles.clip, faint && styles.faint]} pointerEvents="none">
        <Animated.Image
          source={require("../../../assets/face-glow.png")}
          resizeMode="cover"
          style={[styles.glow, glowStyle]}
        />
        {[leftFace, rightFace].map((xml, i) => (
          <View key={i} style={StyleSheet.absoluteFill}>
            <SvgXml xml={xml} width="100%" height="100%" preserveAspectRatio="xMidYMid slice" />
          </View>
        ))}
        <Grain />
      </View>
      {children}
    </PaperBackground>
  );
};

const styles = StyleSheet.create({
  faint: { opacity: 0.35 },
  clip: { overflow: "hidden" },
  glow: { position: "absolute", width: "100%", height: "100%" },
});
