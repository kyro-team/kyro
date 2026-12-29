import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { colors, spacing } from '../../theme';

interface LoadingBarProps {
  progress?: number; // 0 to 1
  animated?: boolean;
}

export const LoadingBar: React.FC<LoadingBarProps> = ({
  progress = 0.5,
  animated = true,
}) => {
  const animatedWidth = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (animated) {
      Animated.timing(animatedWidth, {
        toValue: progress,
        duration: 800,
        useNativeDriver: false,
      }).start();
    }
  }, [progress, animated]);

  const widthPercentage = animated
    ? animatedWidth.interpolate({
        inputRange: [0, 1],
        outputRange: ['0%', '100%'],
      })
    : (`${progress * 100}%` as const);

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.bar,
          {
            width: widthPercentage,
          },
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '80%',
    height: 8,
    backgroundColor: 'rgba(246, 241, 220, 0.3)',
    borderRadius: 4,
    overflow: 'hidden',
  },
  bar: {
    height: '100%',
    backgroundColor: colors.textOnDark,
    borderRadius: 4,
  },
});
