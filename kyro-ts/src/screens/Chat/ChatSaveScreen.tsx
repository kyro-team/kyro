import React, { useContext, useState } from "react";
import { View, Text, StyleSheet, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { BackButton } from "../../components/chat/BackButton";
import { PrimaryButton } from "../../components/chat/PrimaryButton";
import { FadeInView } from "../../components/animated/FadeInView";
import { InfoModal } from "../../components/layout/InfoModal";
import { PaperBackground } from "../../components/layout/PaperBackground";
import { colors, spacing, FONT_FAMILIES, UI } from "../../theme";
import { clearSession } from "../../utils/storage";
import { parseReflectionIntoItems, saveReflectionSession } from "../../services/gemini";
import { AuthContext } from "../../../context/AuthContext";

interface ChatSaveScreenProps {
  navigation: any;
  route: any;
}

const ChatSaveScreen: React.FC<ChatSaveScreenProps> = ({ navigation, route }) => {
  const reflections: string[] = route.params?.reflections ?? [];
  const reflectionItems: any[] = route.params?.reflectionItems ?? [];
  const { transcript = "", userMessages = [] } = route.params ?? {};
  const { user } = useContext(AuthContext);
  const [saving, setSaving] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);

  const handleDelete = () =>
    Alert.alert("Delete this reflection?", "This can't be undone.", [
      { text: "Keep it", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          await clearSession();
          navigation.navigate("ChatConfirmation", { action: "deleted" });
        },
      },
    ]);

  /** Edited or missing items are rebuilt from the summaries, so a save never dead-ends. */
  const getItems = async (): Promise<any[]> => {
    if (reflectionItems.length > 0) return reflectionItems;
    const parsed = await parseReflectionIntoItems(reflections.join("\n"));
    return parsed.length > 0 ? parsed : reflections.map((r) => ({ event: r, insight: r }));
  };

  const handleStore = async () => {
    if (!user?.id) {
      Alert.alert("Not signed in", "Please sign in to save your reflection.");
      return;
    }
    setSaving(true);
    try {
      await saveReflectionSession({ userId: user.id, notes: transcript, items: await getItems() });
      navigation.navigate("ChatConfirmation", { action: "saved", reflections, userMessages });
    } catch (err) {
      console.error("Failed to save reflection session:", err);
      Alert.alert("Save failed", "We couldn’t save your reflection. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <PaperBackground variant="reflect">
      <BackButton onPress={() => navigation.goBack()} />
      <SafeAreaView style={styles.container} edges={["top"]}>
        <Text style={styles.title}>Keep this{"\n"}reflection?</Text>
        <Text style={styles.body}>
          Kyro has your insights ready. Store them to see patterns over time, or delete them now.
        </Text>
        <Text style={styles.link} accessibilityRole="button" onPress={() => setShowPrivacy(true)}>
          How Kyro uses your data
        </Text>

        <FadeInView delay={100} style={styles.actions}>
          <PrimaryButton
            label={saving ? "Storing..." : "Store this reflection"}
            variant="secondary"
            onPress={handleStore}
            disabled={saving}
          />
          <PrimaryButton
            label="Delete this reflection"
            variant="text"
            onPress={handleDelete}
            disabled={saving}
          />
        </FadeInView>
      </SafeAreaView>

      <InfoModal
        visible={showPrivacy}
        onClose={() => setShowPrivacy(false)}
        title="How Kyro uses your data"
        paragraphs={[
          "Stored reflections are saved to your Kyro account.",
          "Kyro uses Google Gemini to transcribe and summarize, so what you share is sent there to be processed.",
          "Choosing Delete means this reflection is not saved to your account.",
        ]}
      />
    </PaperBackground>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: spacing.lg, paddingBottom: spacing.xl },
  title: { ...UI.screenTitle, marginTop: 56 },
  body: {
    fontSize: 18,
    lineHeight: 26,
    fontFamily: FONT_FAMILIES.dmSansMedium,
    color: colors.textPrimary,
    marginTop: spacing.md,
  },
  actions: { flex: 1, justifyContent: "flex-end", gap: spacing.sm },
  link: {
    fontSize: 16,
    lineHeight: 22,
    marginTop: spacing.sm,
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: colors.textPrimary,
    textDecorationLine: "underline",
    paddingVertical: spacing.sm,
  },
});

export default ChatSaveScreen;
