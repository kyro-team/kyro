// screens/chat/ChatReflectionScreen.tsx
import React, { useState } from "react";
import { View, Text, TextInput, StyleSheet, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { AnimatedPressable } from "../../components/animated/AnimatedPressable";
import { FadeInView } from "../../components/animated/FadeInView";
import { BackButton } from "../../components/chat/BackButton";
import { ChatBubble } from "../../components/chat/ChatBubble";
import { GradientBackground } from "../../components/chat/GradientBackground";
import { PrimaryButton } from "../../components/chat/PrimaryButton";
import { colors, spacing, FONT_FAMILIES, UI } from "../../theme";

interface ChatReflectionScreenProps {
  navigation: any;
  route: any;
}

const ChatReflectionScreen: React.FC<ChatReflectionScreenProps> = ({ navigation, route }) => {
  const original: string[] = route.params?.reflections ?? [];
  const [summaries, setSummaries] = useState(original);
  const [editing, setEditing] = useState<number | null>(null);
  const [draft, setDraft] = useState("");

  const startEditing = (index: number) => {
    setDraft(summaries[index]);
    setEditing(index);
  };

  /** Applies the open edit (an empty one is ignored) and returns the latest list. */
  const commitEdit = () => {
    if (editing === null) return summaries;
    const text = draft.trim();
    const next = text ? summaries.map((s, i) => (i === editing ? text : s)) : summaries;
    setSummaries(next);
    setEditing(null);
    return next;
  };

  const handleDone = () => {
    const reflections = commitEdit();
    const edited = reflections.some((r, i) => r !== original[i]);
    navigation.navigate("ChatSave", {
      reflections,
      // Items were built from the original wording, so rebuild them after an edit
      reflectionItems: edited ? null : route.params?.reflectionItems ?? null,
      transcript: route.params?.transcript ?? "",
      userMessages: route.params?.userMessages ?? [],
    });
  };

  return (
    <GradientBackground faint>
      <BackButton onPress={() => navigation.navigate("ChatText")} />
      <SafeAreaView style={styles.container} edges={["top"]}>
        <Text style={styles.title}>You said...</Text>
        <ScrollView
          contentContainerStyle={styles.content}
          automaticallyAdjustKeyboardInsets
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {summaries.map((summary, i) => {
            const isEditing = editing === i;
            return (
              <FadeInView key={i} delay={i * 120}>
                <ChatBubble style={styles.summary}>
                  {isEditing ? (
                    <TextInput
                      style={[styles.summaryText, styles.input]}
                      value={draft}
                      onChangeText={setDraft}
                      multiline
                      autoFocus
                      accessibilityLabel="Edit summary"
                    />
                  ) : (
                    <Text style={styles.summaryText}>{summary}</Text>
                  )}
                  <AnimatedPressable
                    onPress={() => (isEditing ? commitEdit() : startEditing(i))}
                    hitSlop={12}
                    accessibilityRole="button"
                    accessibilityLabel={isEditing ? "Save edit" : "Edit this summary"}
                    style={styles.edit}
                  >
                    <Ionicons name={isEditing ? "checkmark" : "pencil"} size={20} color={colors.textPrimary} />
                  </AnimatedPressable>
                </ChatBubble>
              </FadeInView>
            );
          })}

          <FadeInView delay={summaries.length * 120}>
            <ChatBubble>
              <Text style={styles.question}>Anything else you want to talk about?</Text>
              <View style={styles.actions}>
                <PrimaryButton
                  label="Yes"
                  variant="secondary"
                  style={[styles.action, styles.nested]}
                  onPress={() => navigation.navigate("ChatAnythingElse")}
                />
                <PrimaryButton label="No, that's all" style={styles.action} onPress={handleDone} />
              </View>
            </ChatBubble>
          </FadeInView>
        </ScrollView>
      </SafeAreaView>
    </GradientBackground>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  title: { ...UI.screenTitle, marginTop: 56, marginBottom: spacing.md, paddingHorizontal: spacing.lg },
  content: { paddingHorizontal: spacing.lg, paddingBottom: spacing.xl, gap: spacing.md },
  summary: { flexDirection: "row", alignItems: "center", gap: spacing.md },
  summaryText: {
    flex: 1,
    fontSize: 16,
    lineHeight: 23,
    fontFamily: FONT_FAMILIES.dmSansSemiBold,
    color: colors.textPrimary,
  },
  input: { backgroundColor: colors.paperMid, borderRadius: 12, padding: 10, paddingTop: 8 },
  edit: { width: 28, height: 28, alignItems: "center", justifyContent: "center" },
  question: {
    fontSize: 16,
    lineHeight: 23,
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  actions: { flexDirection: "row", gap: spacing.sm },
  action: { flex: 1, paddingHorizontal: spacing.sm },
  nested: { backgroundColor: colors.paperMid },
});

export default ChatReflectionScreen;
