// screens/chat/ChatAnythingElseScreen.tsx
import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { GradientBackground } from "../../components/chat/GradientBackground";
import { BackButton } from "../../components/chat/BackButton";
import { CircularActionButton } from "../../components/chat/CircularActionButton";
import { loadSession } from "../../utils/storage";

import { colors, spacing, FONT_FAMILIES } from "../../theme";

interface ChatAnythingElseScreenProps {
  navigation: any;
}

const ChatAnythingElseScreen: React.FC<ChatAnythingElseScreenProps> = ({ navigation }) => {
  const handlePassMessages = async (screen: string) => {
    const session = await loadSession();
    const userMessages = session?.messages
      ?.filter((m) => m.isUser)
      .map((m) => m.text) ?? [];

    navigation.navigate(screen, { userMessages });
  };

  const handleBack = () => {
    navigation.goBack();
  };

  return (
    <GradientBackground>
      <BackButton onPress={handleBack} />
      
      <SafeAreaView style={styles.container} edges={["bottom"]}>
        <View style={styles.content}>
          <Text style={styles.title}>Anything else?</Text>

          <View style={styles.actionsContainer}>
            <CircularActionButton
              icon="chatbubbles"
              onPress={() => navigation.navigate("InputSwitching", { mode: "chat" })}
            />

            <CircularActionButton
              icon="mic"
              variant="primary"
              size={100}
              onPress={() => handlePassMessages("ChatListening")}
            />

            <CircularActionButton
              icon="checkmark"
              onPress={() => handlePassMessages("ChatThinking")}
            />
          </View>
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
    justifyContent: "flex-end",
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xl,
  },
  title: {
    fontSize: 42,
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: colors.textPrimary,
    marginBottom: spacing.xl,
    paddingHorizontal: spacing.sm,
  },
  actionsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: spacing.md,
  },
});

export default ChatAnythingElseScreen;