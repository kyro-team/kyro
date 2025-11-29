import * as Haptics from 'expo-haptics';

/**
 * Haptic feedback utilities for Kyro app
 * Uses gentle haptics to match the calm, mindful aesthetic
 */

export const haptics = {
  /**
   * Light haptic for button taps and selections
   */
  light: () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  },

  /**
   * Selection haptic for tab switching and mode changes
   */
  selection: () => {
    Haptics.selectionAsync();
  },

  /**
   * Success haptic for completing actions (saving, storing)
   */
  success: () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  },

  /**
   * Warning haptic for destructive actions (delete)
   */
  warning: () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
  },

  /**
   * Medium haptic for important state changes
   */
  medium: () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  },
};
