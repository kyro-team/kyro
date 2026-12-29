import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { BackButton } from "../../components/chat/BackButton";
import { PrimaryButton } from "../../components/chat/PrimaryButton";
import { FadeInView } from "../../components/animated/FadeInView";
import { Grain, PaperBackground } from "../../components/layout/PaperBackground";
import { KyroScoreModal } from "../../components/plan/KyroScoreModal";
import { formatPlace, formatRange, useTodayEvents } from "../../data/today";
import { colors, spacing, FONT_FAMILIES, UI } from "../../theme";

interface EventDetailsScreenProps {
  navigation: any;
  route: any;
}

const EventDetailsScreen: React.FC<EventDetailsScreenProps> = ({ navigation, route }) => {
  const event = useTodayEvents().find((e) => e.id === route.params?.eventId);
  const [showScoreInfo, setShowScoreInfo] = useState(false);

  return (
    <PaperBackground variant={event?.warning ? "rust" : "paper"}>
      <BackButton onPress={() => navigation.goBack()} />
      <SafeAreaView style={styles.safeArea} edges={["top"]}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <FadeInView>
            <View style={styles.card}>
              <Grain radius={24} />
              {!event ? (
                <Text style={styles.body}>This event is no longer on your calendar.</Text>
              ) : (
                <>
                  <Text style={styles.title}>{event.title}</Text>
                  <Text style={styles.place}>{formatPlace(event.location)}</Text>
                  <Text style={styles.time}>{formatRange(event)}</Text>

                  <Text style={styles.body}>{event.note}</Text>
                  {event.suggestion && <Text style={styles.suggestion}>{event.suggestion}</Text>}

                  <View style={styles.score} accessible accessibilityLabel={`Kyro score ${event.kyroScore}`}>
                    <Text style={styles.scoreNumber}>{event.kyroScore}</Text>
                    <Text style={styles.scoreLabel}>KYRO</Text>
                  </View>
                  <Text style={styles.link} accessibilityRole="button" onPress={() => setShowScoreInfo(true)}>
                    What does this score mean?
                  </Text>

                  <View style={styles.actions}>
                    <PrimaryButton
                      label="Keep as is"
                      variant="secondary"
                      style={[styles.action, styles.nested]}
                      onPress={() => navigation.goBack()}
                    />
                    <PrimaryButton
                      label="Reschedule"
                      style={styles.action}
                      onPress={() => navigation.navigate("Reschedule", { eventId: event.id })}
                    />
                  </View>
                </>
              )}
            </View>
          </FadeInView>
        </ScrollView>
      </SafeAreaView>
      <KyroScoreModal visible={showScoreInfo} onClose={() => setShowScoreInfo(false)} />
    </PaperBackground>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  scrollContent: { padding: spacing.lg, paddingTop: 56 },
  card: { ...UI.card, padding: spacing.lg },
  title: { ...UI.screenTitle },
  place: { fontSize: 15, lineHeight: 21, fontFamily: FONT_FAMILIES.dmSansMedium, color: colors.textPrimary, marginTop: spacing.xs },
  time: { fontSize: 17, lineHeight: 23, fontFamily: FONT_FAMILIES.dmSansSemiBold, color: colors.textPrimary, marginTop: spacing.sm },
  body: { fontSize: 16, lineHeight: 23, fontFamily: FONT_FAMILIES.dmSansRegular, color: colors.textPrimary, marginTop: spacing.md },
  suggestion: { fontSize: 16, lineHeight: 23, fontFamily: FONT_FAMILIES.dmSansBold, color: colors.textPrimary, marginTop: spacing.md },
  score: { alignItems: "center", marginTop: spacing.lg },
  scoreNumber: { fontSize: 72, lineHeight: 80, fontFamily: FONT_FAMILIES.dmSansBold, color: colors.textPrimary },
  scoreLabel: { fontSize: 18, lineHeight: 24, fontFamily: FONT_FAMILIES.dmSansBold, color: colors.textPrimary },
  link: {
    fontSize: 14, lineHeight: 20, fontFamily: FONT_FAMILIES.dmSansSemiBold, color: colors.textPrimary,
    textDecorationLine: "underline", textAlign: "center", paddingVertical: spacing.sm,
  },
  actions: { flexDirection: "row", gap: spacing.sm, marginTop: spacing.lg },
  action: { flex: 1, paddingHorizontal: spacing.sm },
  nested: { backgroundColor: colors.paperMid },
});

export default EventDetailsScreen;
