import React from "react";
import { Image, StyleSheet, View, ViewStyle, StyleProp } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

/**
 * Every screen sits on one of these. The gradients come from the Figma flow:
 * plain paper, a calm day, a busy day, the event overlay, and reflection.
 */
const GRADIENTS = {
  paper: { colors: ["#D3CEB4", "#CBC5A9"], locations: [0, 1] },
  calm: { colors: ["#D0CAAF", "#CDC8AC", "#3D7C7D", "#C9C4A7", "#CBC5A9"], locations: [0, 0.18, 0.5, 0.82, 1] },
  busy: { colors: ["#D0CAAF", "#CDC5A9", "#87341F", "#C9BFA2", "#CBC5A9"], locations: [0, 0.18, 0.5, 0.82, 1] },
  rust: { colors: ["#C0805F", "#A9583D", "#B06A4C"], locations: [0, 0.6, 1] },
  reflect: {
    colors: ["#D0CBAE", "#BFC399", "#AAB87D", "#98AC64", "#658C64", "#3A6C68", "#2F6163"],
    locations: [0, 0.18, 0.34, 0.46, 0.64, 0.82, 1],
  },
} as const;

export type PaperVariant = keyof typeof GRADIENTS;

/** Paper grain. Drop it in as the first child of anything that should feel like paper. */
export const Grain: React.FC<{ radius?: number }> = ({ radius = 0 }) => (
  <View
    pointerEvents="none"
    style={[StyleSheet.absoluteFill, { borderRadius: radius, overflow: "hidden" }]}
  >
    <Image
      source={require("../../../assets/grain.png")}
      resizeMode="repeat"
      style={styles.grain}
    />
  </View>
);

interface PaperBackgroundProps {
  variant?: PaperVariant;
  style?: StyleProp<ViewStyle>;
  children?: React.ReactNode;
}

export const PaperBackground: React.FC<PaperBackgroundProps> = ({
  variant = "paper",
  style,
  children,
}) => {
  const gradient = GRADIENTS[variant];
  return (
    <View style={[styles.fill, style]}>
      <LinearGradient
        colors={gradient.colors}
        locations={gradient.locations}
        style={StyleSheet.absoluteFill}
      />
      <Grain />
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  fill: { flex: 1 },
  grain: { width: "100%", height: "100%" },
});
