import { Easing } from 'react-native-reanimated';

/**
 * Animation constants and utilities for Kyro app
 * Professional easing curves and timing values
 */

export const ANIMATION_CONFIG = {
  // Durations (ms)
  INSTANT: 150,
  FAST: 250,
  NORMAL: 350,
  SLOW: 500,

  // Spring configs
  SPRING_CONFIG: {
    damping: 20,
    stiffness: 90,
    mass: 1,
    overshootClamping: false,
    restDisplacementThreshold: 0.01,
    restSpeedThreshold: 0.01,
  },

  GENTLE_SPRING: {
    damping: 25,
    stiffness: 120,
    mass: 1,
    overshootClamping: false,
    restDisplacementThreshold: 0.01,
    restSpeedThreshold: 0.01,
  },

  BOUNCY_SPRING: {
    damping: 15,
    stiffness: 100,
    mass: 0.8,
    overshootClamping: false,
    restDisplacementThreshold: 0.01,
    restSpeedThreshold: 0.01,
  },
};

/**
 * Professional easing curves
 */
export const EASING = {
  // Smooth ease out for natural exits
  easeOut: Easing.out(Easing.poly(4)),

  // Smooth ease in for natural entrances
  easeIn: Easing.in(Easing.poly(3)),

  // iOS-like curve for premium feel
  iosCurve: Easing.bezier(0.22, 1, 0.36, 1),

  // Gentle curve for subtle animations
  gentle: Easing.bezier(0.25, 0.1, 0.25, 1),

  // Sharp for quick transitions
  sharp: Easing.bezier(0.4, 0.0, 0.2, 1),
};

/**
 * Common animation values
 */
export const ANIMATION_VALUES = {
  // Scale for button press
  BUTTON_PRESS_SCALE: 0.95,

  // Parallax distance
  PARALLAX_DISTANCE: 15,

  // Fade delays
  FADE_DELAY_SHORT: 50,
  FADE_DELAY_MEDIUM: 80,
  FADE_DELAY_LONG: 120,
};
