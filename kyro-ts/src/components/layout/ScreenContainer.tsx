import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../../theme';
import { spacing } from '../../theme';

/**
 * ScreenContainer - Common layout wrapper for all screens
 * Provides consistent padding, safe area handling, and background color
 */

interface ScreenContainerProps {
  children: React.ReactNode;
  backgroundColor?: string;
  useSafeArea?: boolean;
  padding?: boolean;
  style?: ViewStyle;
}

export const ScreenContainer: React.FC<ScreenContainerProps> = ({
  children,
  backgroundColor = colors.backgroundBrown,
  useSafeArea = true,
  padding = true,
  style,
}) => {
  const containerStyle = [
    styles.container,
    { backgroundColor },
    padding && styles.padding,
    style,
  ];

  if (useSafeArea) {
    return (
      <SafeAreaView style={containerStyle} edges={['top', 'left', 'right']}>
        {children}
      </SafeAreaView>
    );
  }

  return <View style={containerStyle}>{children}</View>;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  padding: {
    paddingHorizontal: spacing.md,
  },
});
