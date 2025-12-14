// screens/chat/ChatThinkingScreen.tsx
import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { GradientBackground } from "../../components/chat/GradientBackground";
import { LoadingBar } from "../../components/chat/LoadingBar";
import {
  generateReflections,
  parseReflectionIntoItems,
} from "../../services/gemini";

import { colors, spacing, FONT_FAMILIES } from "../../theme";

const LOADING_MESSAGES = [
  "Thinking…",
  "Processing your reflections…",
  "Almost there…",
  "Interesting...",
];

interface ChatThinkingScreenProps {
  navigation: any;
  route: {
    params?: {
      userMessages?: string[];
    };
  };
}

const ChatThinkingScreen: React.FC<ChatThinkingScreenProps> = ({
  navigation,
  route,
}) => {
  const userMessages = route.params?.userMessages ?? [];
  const [step, setStep] = useState(0);
  const [progress, setProgress] = useState(0);

  // Rotate loading text
  useEffect(() => {
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % LOADING_MESSAGES.length);
    }, 1200);

    return () => clearInterval(interval);
  }, []);

  // Simulate progress while generating
  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        // Progress from 0 to 0.9, then wait for actual completion
        if (prev < 0.9) {
          return prev + 0.05;
        }
        return prev;
      });
    }, 150);

    return () => clearInterval(progressInterval);
  }, []);

  // Run reflection generation
  useEffect(() => {
    run();
  }, []);

  const run = async () => {
    const transcript = userMessages.join("\n");

    try {
      // 1. Generate reflections
      const reflections = await generateReflections(transcript);

      // 2. Parse them into structured items
      const reflectionItems = await parseReflectionIntoItems(transcript);

      // 3. Complete progress
      setProgress(1);

      // 4. Navigate with both
      setTimeout(() => {
        navigation.replace("ChatReflection", {
          reflections,
          reflectionItems,
          userMessages,
        });
      }, 300);
    } catch (err) {
      console.error("Thinking screen failed:", err);

      setProgress(1);

      // Fallback reflections
      const fallbackReflections = [
        "You reflected thoughtfully on your day.",
        "You expressed meaningful feelings.",
        "You noticed something important to you.",
      ];

      setTimeout(() => {
        navigation.replace("ChatReflection", {
          reflections: fallbackReflections,
          reflectionItems: null,
          transcript,
        });
      }, 300);
    }
  };

  return (
    <GradientBackground>
      <SafeAreaView style={styles.container}>
        <View style={styles.content}>
          <Text style={styles.loadingText}>{LOADING_MESSAGES[step]}</Text>

          <LoadingBar progress={progress} animated={true} />
        </View>
      </SafeAreaView>
    </GradientBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: spacing.lg,
    gap: spacing.xl,
  },
  loadingText: {
    fontSize: 32,
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: colors.textPrimary,
    textAlign: "center",
  },
});

export default ChatThinkingScreen;
