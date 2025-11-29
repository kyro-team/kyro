import React, { useCallback } from 'react';
import { Pressable, PressableProps } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { haptics } from '../../utils/haptics';
import { ANIMATION_CONFIG, ANIMATION_VALUES } from '../../utils/animations';

const AnimatedPressableComponent = Animated.createAnimatedComponent(Pressable);

interface AnimatedPressableProps extends PressableProps {
  enableHaptics?: boolean;
  hapticType?: 'light' | 'medium' | 'selection';
  scaleValue?: number;
}

/**
 * Animated pressable with scale micro-animation and haptic feedback
 * Provides premium interaction feel
 */
export const AnimatedPressable: React.FC<AnimatedPressableProps> = ({
  children,
  enableHaptics = true,
  hapticType = 'light',
  scaleValue = ANIMATION_VALUES.BUTTON_PRESS_SCALE,
  onPress,
  style,
  ...props
}) => {
  const scale = useSharedValue(1);

  const handlePressIn = useCallback(() => {
    scale.value = withSpring(scaleValue, ANIMATION_CONFIG.GENTLE_SPRING);
  }, [scale, scaleValue]);

  const handlePressOut = useCallback(() => {
    scale.value = withSpring(1, ANIMATION_CONFIG.GENTLE_SPRING);
  }, [scale]);

  const handlePress = useCallback(
    (event: any) => {
      if (enableHaptics) {
        haptics[hapticType]();
      }
      onPress?.(event);
    },
    [enableHaptics, hapticType, onPress]
  );

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <AnimatedPressableComponent
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onPress={handlePress}
      style={[style, animatedStyle]}
      {...props}
    >
      {children}
    </AnimatedPressableComponent>
  );
};
