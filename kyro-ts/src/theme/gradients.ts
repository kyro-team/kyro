/**
 * Kyro App Design System - Gradients
 * Used for backgrounds and decorative elements
 */

export const GRADIENTS = {
  primary: {
    colors: [
      "rgba(232, 220, 200, 0.95)",
      "rgba(90, 155, 147, 0.7)",
      "rgba(90, 155, 147, 0.85)",
    ],
    locations: [0, 0.6, 1],
  },
  loading: {
    colors: [
      "#E8DCC8", // Beige/cream at top
      "#5A9B93", // Turquoise/teal in middle
      "#A8C77D", // Lime/yellow-green at bottom
    ],
    locations: [0, 0.5, 1],
  },
} as const;

export type GradientKey = keyof typeof GRADIENTS;
