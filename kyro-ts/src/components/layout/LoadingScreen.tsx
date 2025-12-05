import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions, StatusBar } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSequence,
  Easing
} from 'react-native-reanimated';
import { FONT_FAMILIES, FONT_SIZES } from '../../theme/typography';

const { width, height } = Dimensions.get('screen');

interface LoadingScreenProps {
  showText?: boolean;
}

/**
 * LoadingScreen - Shows loading background with optional welcome text
 * Displayed on app startup while fonts and resources are loading
 */
export const LoadingScreen: React.FC<LoadingScreenProps> = ({ showText = true }) => {
  console.log('LoadingScreen component rendering');

  const opacity = useSharedValue(0);

  useEffect(() => {
    // Fade in for 1s, hold for 2s, fade out for 1s (total 4s)
    opacity.value = withSequence(
      withTiming(1, { duration: 1000, easing: Easing.ease }),
      withTiming(1, { duration: 2000 }),
      withTiming(0, { duration: 1000, easing: Easing.ease })
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      opacity: opacity.value,
    };
  });

  return (
    <View style={styles.container}>
      <StatusBar hidden={true} />
      <LinearGradient
        colors={['#E8DCC8', '#B8CC8F', '#8AB89D', '#5A9B93', '#4A8A82']}
        locations={[0, 0.3, 0.5, 0.7, 1]}
        style={styles.backgroundContainer}
      />
      {showText && (
        <Animated.View style={[styles.textContainer, animatedStyle]}>
          <Text style={styles.welcomeText}>Welcome back to</Text>
          <Text style={styles.kyroText}>KYRO</Text>
        </Animated.View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backgroundContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
  },
  textContainer: {
    alignItems: 'center',
    zIndex: 10,
  },
  welcomeText: {
    fontFamily: FONT_FAMILIES.dmSansRegular,
    fontSize: 16,
    color: '#000000',
    marginBottom: 4,
    letterSpacing: 0,
  },
  kyroText: {
    fontFamily: FONT_FAMILIES.dmSansBlack,
    fontSize: 56,
    color: '#000000',
    letterSpacing: 1,
    fontWeight: '900',
  },
});
