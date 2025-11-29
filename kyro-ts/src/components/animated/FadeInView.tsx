import React, { useEffect } from 'react';
import { ViewProps } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import { ANIMATION_CONFIG, EASING } from '../../utils/animations';

interface FadeInViewProps extends Animated.AnimateProps<ViewProps> {
  delay?: number;
  duration?: number;
  children: React.ReactNode;
}

/**
 * Animated view that fades in content smoothly
 * Used for delayed content reveal and professional screen transitions
 */
export const FadeInView: React.FC<FadeInViewProps> = ({
  delay = 0,
  duration = ANIMATION_CONFIG.NORMAL,
  children,
  style,
  ...props
}) => {
  const opacity = useSharedValue(0);

  useEffect(() => {
    opacity.value = withDelay(
      delay,
      withTiming(1, {
        duration,
        easing: EASING.gentle,
      })
    );
  }, [delay, duration, opacity]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <Animated.View style={[style, animatedStyle]} {...props}>
      {children}
    </Animated.View>
  );
};
