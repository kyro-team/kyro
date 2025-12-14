import React, { useEffect } from "react";
import { View, Text, StyleSheet, Dimensions, StatusBar } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSequence,
  Easing,
} from "react-native-reanimated";
import { FONT_FAMILIES } from "../../theme/typography";

const { width, height } = Dimensions.get("screen");

interface LoadingScreenProps {
  showText?: boolean;
  onFinish?: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({
  showText = true,
  onFinish,
}) => {
  const opacity = useSharedValue(0);

  useEffect(() => {
    opacity.value = withSequence(
      withTiming(1, { duration: 1000, easing: Easing.ease }),
      withTiming(1, { duration: 2000 }),
      withTiming(0, { duration: 1000, easing: Easing.ease })
    );

    const timer = setTimeout(() => {
      if (onFinish) onFinish();
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <View style={styles.container}>
      <StatusBar hidden />
      <LinearGradient
        colors={["#E8DCC8", "#B8CC8F", "#8AB89D", "#5A9B93", "#4A8A82"]}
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
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
  },
  backgroundContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  textContainer: {
    alignItems: "center",
    zIndex: 10,
  },
  welcomeText: {
    fontFamily: FONT_FAMILIES.dmSansRegular,
    fontSize: 16,
    color: "#000",
  },
  kyroText: {
    fontFamily: FONT_FAMILIES.dmSansBlack,
    fontSize: 56,
    color: "#000",
    letterSpacing: 1,
    fontWeight: "900",
  },
});
