// screens/chat/ChatAnythingElseScreen.tsx
import React from "react";
import { View, Text, StyleSheet, ImageBackground } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { SvgXml } from "react-native-svg";

import { BackButton } from "../../components/chat/BackButton";
import { CircularActionButton } from "../../components/chat/CircularActionButton";
import { loadSession } from "../../utils/storage";

import { colors, spacing, FONT_FAMILIES } from "../../theme";

const facesSvg = `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#FDFADB"/></svg>`;

const ChatAnythingElseScreen = ({ navigation }) => {
  const handlePassMessages = async (screen: string) => {
    const session = await loadSession();
    const userMessages = session?.messages
      ?.filter((m) => m.isUser)
      .map((m) => m.text) ?? [];

    navigation.navigate(screen, { userMessages });
  };

  return (
    <ImageBackground
      source={require("../../../assets/chat_loading_background.png")}
      style={styles.background}
    >
      <View style={styles.svgContainer}>
        <SvgXml xml={facesSvg} width="100%" height="100%" />
      </View>

      <BackButton onPress={() => navigation.goBack()} />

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
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: { flex: 1 },
  svgContainer: { position: "absolute", top: 0, left: 0, right: 0, bottom: 0 },
  container: { flex: 1 },
  content: {
    flex: 1,
    justifyContent: "flex-end",
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
    gap: spacing.xl,
  },
  title: {
    fontSize: 42,
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: colors.textPrimary,
  },
  actionsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: spacing.md,
  },
});

export default ChatAnythingElseScreen;
