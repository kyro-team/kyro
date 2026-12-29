/**
 * Kyro App Design System - Colors
 * Visual aesthetic: Vintage paper, warm tones, grain texture,
 * teal accents, soft shadows, organic rounded shapes
 */

export const COLORS = {
  // Neutrals (Paper Tones)
  paperBeige: "#DED7BA",
  sandTan: "#C6BF9A",
  darkBrown: "#27140A",
  darkerBrown: "#3d2f24",

  cream: "#F6F1DC", // text on teal and rust

  // Accents
  primaryTeal: "#2F6B6D",
  secondaryTeal: "#3D7C7D",
  accentRed: "#87341F",

  // Semantic
  text: {
    primary: "#27140A",
    secondary: "#27140A",
    muted: "rgba(61, 40, 23, 0.8)",
  },

  background: {
    primary: "#DED7BA",
    secondary: "#C6BF9A",
    teal: "#3D7C7D",
  },

  border: {
    default: "#27140A",
    light: "rgba(61, 40, 23, 0.2)",
  },

  // Overlays & Effects
  grain: "rgba(0, 0, 0, 0.02)",
  shadow: "#000",
} as const;

export type ColorKey = keyof typeof COLORS;
