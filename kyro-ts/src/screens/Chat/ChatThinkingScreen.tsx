// screens/chat/ChatThinkingScreen.tsx
import React, { useEffect } from "react";
import { View, ActivityIndicator, StyleSheet, ImageBackground } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { generateReflections } from "../../services/gemini";

import { colors, spacing } from "../../theme";

const ChatThinkingScreen = ({ navigation, route }) => {
  const userMessages = route.params?.userMessages ?? [];

  useEffect(() => {
    run();
  }, []);

  const run = async () => {
    const reflections = await generateReflections(userMessages);

    navigation.replace("ChatReflection", {
      reflections,
      userMessages,
    });
  };

  return (
    <ImageBackground
      source={require("../../../assets/chat_loading_background.png")}
      style={{ flex: 1 }}
    >
      <SafeAreaView style={styles.container}>
        <ActivityIndicator size="large" color={colors.textPrimary} />
      </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: spacing.lg,
  },
});

export default ChatThinkingScreen;
