import React, { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import DayPanel from "../../components/calendar/DynamicPrev";
import { PrimaryButton } from "../../components/chat/PrimaryButton";
import { Grain, PaperBackground } from "../../components/layout/PaperBackground";
import { SuggestionDrawer } from "../../components/suggestions/SuggestionDrawer";
import { useSuggestions } from "../../components/suggestions/useSuggestions";
import { DaySuggestion, isBusy, rescheduleEvent, suggestionsFor, useTodayEvents } from "../../data/today";
import { supabase } from "../../lib/supabase";
import { colors, spacing, FONT_FAMILIES, UI } from "../../theme";

const HomeScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const events = useTodayEvents();
  const busy = isBusy(events);
  const [showTalk, setShowTalk] = useState(true);
  const { suggestions, remove, undo } = useSuggestions(suggestionsFor(events));

  const [firstName, setFirstName] = useState<string | null>(null);
  const fetchProfile = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    const { data, error } = await supabase
      .from("profiles")
      .select("first_name")
      .eq("id", user.id)
      .single();

    if (!error && data) {
      setFirstName(data.first_name);
    }
  };
  useEffect(() => {
    fetchProfile();
  }, []);

  const handleAdd = ({ eventId, newEnd }: DaySuggestion) => {
    if (newEnd) return rescheduleEvent(eventId, { end: newEnd });
    navigation.navigate("Plan", { screen: "Reschedule", params: { eventId }, initial: false });
  };

  return (
    <PaperBackground variant={busy ? "busy" : "calm"}>
      <SafeAreaView style={styles.fill} edges={["top"]}>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <View>
            <Text style={styles.title}>{firstName ? `Hello ${firstName},` : "Hello,"}</Text>
            <Text style={styles.body}>
              Looks like a pretty{" "}
              <Text style={{ fontFamily: FONT_FAMILIES.dmSansBold, color: busy ? colors.error : colors.primaryTeal }}>
                {busy ? "busy" : "calm"}
              </Text>{" "}
              day today.
            </Text>
          </View>

          <DayPanel events={events} busy={busy} onPress={() => navigation.navigate("Plan")} />

          {showTalk && (
            <View style={styles.talk}>
              <Grain radius={24} />
              <Text style={styles.talkText}>Want to talk about your day?</Text>
              <View style={styles.talkActions}>
                <PrimaryButton label="Not now" variant="secondary" style={[styles.fill, styles.nested]} onPress={() => setShowTalk(false)} />
                <PrimaryButton label="Let's Talk" style={styles.fill} onPress={() => navigation.navigate("Talk")} />
              </View>
            </View>
          )}

          <SuggestionDrawer suggestions={suggestions} onAdd={handleAdd} onDismiss={remove} onUndo={undo} />
        </ScrollView>
      </SafeAreaView>
    </PaperBackground>
  );
};

const styles = StyleSheet.create({
  fill: { flex: 1 },
  content: { padding: spacing.lg, paddingTop: spacing.md, gap: spacing.md },
  title: { ...UI.screenTitle },
  body: { fontSize: 17, lineHeight: 24, fontFamily: FONT_FAMILIES.dmSansMedium, color: colors.textPrimary },
  talk: { ...UI.card, padding: spacing.md, gap: spacing.md },
  talkText: { fontSize: 18, lineHeight: 24, fontFamily: FONT_FAMILIES.dmSansBold, color: colors.textPrimary },
  talkActions: { flexDirection: "row", gap: spacing.sm },
  nested: { backgroundColor: colors.paperMid },
});

export default HomeScreen;
