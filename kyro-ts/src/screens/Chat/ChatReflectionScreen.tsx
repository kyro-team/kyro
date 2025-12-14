// screens/chat/ChatReflectionScreen.tsx
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ImageBackground,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { BackButton } from "../../components/chat/BackButton";
import { ChatBubble } from "../../components/chat/ChatBubble";

import { colors, spacing, FONT_FAMILIES } from "../../theme";

const ChatReflectionScreen = ({ navigation, route }) => {
  const reflections = route.params?.reflections ?? [];
  const reflectionItems = route.params?.reflectionItems ?? null;
  const transcript = route.params?.transcript ?? "";

  const handleYes = () => {
    navigation.navigate("ChatAnythingElse");
  };

  const handleNo = () => {

    navigation.navigate("ChatSave", {
      reflections,
      reflectionItems,
      transcript,
    });
  };

  return (
    <ImageBackground
      source={require("../../../assets/reflection_background.png")}
      style={{ flex: 1 }}
    >
      <BackButton onPress={() => navigation.navigate("ChatText")} />

      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.title}>You said...</Text>

          <View style={styles.reflectionsContainer}>
            {reflections.map((r, i) => (
              <ChatBubble key={i} style={styles.reflectionBubble}>
                <Text style={styles.reflectionText}>{r}</Text>
              </ChatBubble>
            ))}

            <ChatBubble style={styles.questionBubble}>
              <Text style={styles.questionText}>
                Anything else you want to talk about?
              </Text>

              <View style={styles.segmentedButton}>
                <TouchableOpacity style={styles.leftBtn} onPress={handleYes}>
                  <Text style={styles.leftText}>Yes!</Text>
                </TouchableOpacity>

                <View style={styles.divider} />

                <TouchableOpacity style={styles.rightBtn} onPress={handleNo}>
                  <Text style={styles.rightText}>No, that's all.</Text>
                </TouchableOpacity>
              </View>
            </ChatBubble>
          </View>
        </ScrollView>
      </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: spacing.lg, paddingTop: spacing.xl, paddingBottom: 160 },
  title: {
    fontSize: 42,
    fontFamily: FONT_FAMILIES.dmSansBold,
    marginBottom: spacing.lg,
    color: colors.textPrimary,
  },
  reflectionsContainer: { gap: spacing.md },
  reflectionBubble: {
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.xl,
  },
  reflectionText: {
    fontSize: 17,
    fontFamily: FONT_FAMILIES.dmSansRegular,
    color: colors.textPrimary,
  },
  questionBubble: {
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.xl,
    gap: spacing.lg,
  },
  questionText: {
    fontSize: 18,
    fontFamily: FONT_FAMILIES.dmSansSemiBold,
    color: colors.textPrimary,
  },
  segmentedButton: {
    flexDirection: "row",
    height: 56,
    borderRadius: 38,
    borderWidth: 2,
    borderColor: "#F5F0E6",
    overflow: "hidden",
  },
  leftBtn: {
    flex: 1,
    backgroundColor: "#B8AC95",
    justifyContent: "center",
    alignItems: "center",
  },
  rightBtn: {
    flex: 1.1,
    backgroundColor: "#157B7B",
    justifyContent: "center",
    alignItems: "center",
  },
  leftText: {
    fontFamily: FONT_FAMILIES.dmSansMedium,
    color: "#3B2418",
    fontSize: 14,
  },
  rightText: {
    fontFamily: FONT_FAMILIES.dmSansMedium,
    color: "#FFF",
    fontSize: 14,
  },
  divider: { width: 1, backgroundColor: "#F5F0E6", opacity: 0.5 },
});

export default ChatReflectionScreen;
