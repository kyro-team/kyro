import { useEffect } from 'react';
import { useSharedValue, withDelay, withTiming } from 'react-native-reanimated';
import { ANIMATION_CONFIG, EASING } from '../utils/animations';

interface UseAnimatedEntryOptions {
  delay?: number;
  duration?: number;
}

/**
 * Hook for animating screen entry
 * Returns opacity and translateY values for smooth entrance
 */
export const useAnimatedEntry = (options: UseAnimatedEntryOptions = {}) => {
  const {
    delay = 0,
    duration = ANIMATION_CONFIG.NORMAL,
  } = options;

  const opacity = useSharedValue(0);
  const translateY = useSharedValue(20);

  useEffect(() => {
    opacity.value = withDelay(
      delay,
      withTiming(1, {
        duration,
        easing: EASING.gentle,
      })
    );

    translateY.value = withDelay(
      delay,
      withTiming(0, {
        duration,
        easing: EASING.iosCurve,
      })
    );
  }, [delay, duration, opacity, translateY]);

  return { opacity, translateY };
};
