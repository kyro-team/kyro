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
} as const;

export type GradientKey = keyof typeof GRADIENTS;
