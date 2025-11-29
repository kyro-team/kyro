import React, { useEffect } from 'react';
import { ImageBackground, ImageBackgroundProps } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { ANIMATION_CONFIG, ANIMATION_VALUES } from '../../utils/animations';

const AnimatedImageBackground = Animated.createAnimatedComponent(ImageBackground);

interface ParallaxBackgroundProps extends ImageBackgroundProps {
  enableParallax?: boolean;
  parallaxDistance?: number;
}

/**
 * Image background with subtle parallax effect on mount
 * Adds depth to gradient backgrounds
 */
export const ParallaxBackground: React.FC<ParallaxBackgroundProps> = ({
  enableParallax = true,
  parallaxDistance = ANIMATION_VALUES.PARALLAX_DISTANCE,
  children,
  style,
  ...props
}) => {
  const translateY = useSharedValue(enableParallax ? parallaxDistance : 0);

  useEffect(() => {
    if (enableParallax) {
      translateY.value = withSpring(0, ANIMATION_CONFIG.SPRING_CONFIG);
    }
  }, [enableParallax, translateY]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <AnimatedImageBackground
      style={[style, animatedStyle]}
      {...props}
    >
      {children}
    </AnimatedImageBackground>
  );
};
