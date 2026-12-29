// screens/chat/ChatThinkingScreen.tsx
import React, { useEffect, useState } from "react";
import { View, StyleSheet } from "react-native";

import { VoiceScreen } from "../../components/chat/VoiceScreen";
import { LoadingBar } from "../../components/chat/LoadingBar";
import {
  generateReflections,
  parseReflectionIntoItems,
} from "../../services/gemini";

import { spacing } from "../../theme";

const LOADING_MESSAGES = [
  "Processing...",
  "Interesting...",
  "Summarizing...",
  "Reflecting...",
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
    }, 1800);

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
          transcript,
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
          userMessages,
          transcript,
        });
      }, 300);
    }
  };

  return (
    <VoiceScreen title={LOADING_MESSAGES[step]} message="Kyro is finding what mattered in what you shared." mood="thinking">
      <View style={styles.bar}>
        <LoadingBar progress={progress} animated={true} />
      </View>
    </VoiceScreen>
  );
};

const styles = StyleSheet.create({
  bar: { alignItems: "center", marginBottom: spacing.xl },
});

export default ChatThinkingScreen;
