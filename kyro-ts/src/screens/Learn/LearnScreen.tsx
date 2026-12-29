import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ThisWeekCard } from "../../components/learn/ThisWeekCard";
import { InsightCard } from "../../components/learn/InsightCard";
import { EnergyChart } from "../../components/learn/EnergyChart";
import { PaperBackground } from "../../components/layout/PaperBackground";
import { KyroScoreModal } from "../../components/plan/KyroScoreModal";
import { SuggestionDrawer } from "../../components/suggestions/SuggestionDrawer";
import { useSuggestions } from "../../components/suggestions/useSuggestions";
import { LearnMoreCarousel } from "../../components/learn/LearnMoreCarousel";
import { colors, spacing, UI } from "../../theme";

// Import lesson icons
import MoodAndMusicIcon from "../../../assets/lessons-icons/mood-and-music.svg";
import EnergyIcon from "../../../assets/lessons-icons/energy.svg";
import BrainIcon from "../../../assets/lessons-icons/brain.svg";
import LaughterIcon from "../../../assets/lessons-icons/laughter.svg";

interface LearnScreenProps {
  navigation: any;
}

// Static data
const INITIAL_SUGGESTIONS = [
  {
    id: "1",
    text: "Try scheduling team meetings after lunch when you're more energized, not first thing in the morning.",
  },
  {
    id: "2",
    text: "Group projects tend to drain you. Try blocking 15 minutes before each one for solo prep.",
  },
];

const LEARN_MORE_ITEMS = [
  {
    id: "1",
    title: "Mood and Music",
    backgroundColor: "#FFE5F0",
    icon: MoodAndMusicIcon,
  },
  {
    id: "2",
    title: "Energy & Kindness",
    backgroundColor: "#E8F5E9",
    icon: EnergyIcon,
  },
  {
    id: "3",
    title: "Brain, Heart, Energy",
    backgroundColor: "#FFE5E5",
    icon: BrainIcon,
  },
  {
    id: "4",
    title: "Laughter and Mental Health",
    backgroundColor: "#FFF0E0",
    icon: LaughterIcon,
  },
];

// Sample scores. They average to the 80 shown above.
const WEEK_ENERGY = [
  { day: "Sun", value: 78 },
  { day: "Mon", value: 70 },
  { day: "Tue", value: 74 },
  { day: "Wed", value: 84 },
  { day: "Thu", value: 81 },
  { day: "Fri", value: 85 },
  { day: "Sat", value: 88 },
];

/** The last full Sunday to Saturday week, e.g. "December 13 – December 19" */
function thisWeek() {
  const day = (offset: number) => {
    const d = new Date();
    d.setDate(d.getDate() - d.getDay() + offset);
    return d.toLocaleDateString("en-US", { month: "long", day: "numeric" });
  };
  return `${day(-7)} – ${day(-1)}`;
}

const LearnScreen: React.FC<LearnScreenProps> = ({ navigation }) => {
  const [showScoreModal, setShowScoreModal] = useState(false);

  const { suggestions, remove, undo } = useSuggestions(INITIAL_SUGGESTIONS);

  return (
    <PaperBackground>
      <SafeAreaView style={styles.safeArea} edges={["top"]}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Learn</Text>
        </View>

        {/* Content */}
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* This Week Card */}
          <ThisWeekCard
            dateRange={thisWeek()}
            score={80}
            scoreChange={7}
            scoreDescription="Your days left you with plenty of energy, and more than the week before. Nice job!"
            zoneTitle="You're in the Green Zone!"
            zoneDescription="This means you're in a great place to combat burnout, if necessary."
            ctaText="Take 10 minutes to do something that restores your energy. You're doing really, really well."
            onScoreInfoPress={() => setShowScoreModal(true)}
          />

          <EnergyChart data={WEEK_ENERGY} />

          {/* Insight Cards */}
          <InsightCard
            title="What Energizes You"
            description="Social lunches and creative work consistently boost your mood. You've had 3 energizing social events last week."
            accentColor={colors.primaryTeal}
          />

          <InsightCard
            title="What Drains You"
            description="Group project work tends to leave you feeling stressed and exhausted. Consider breaking these into smaller chunks with breaks in between."
            accentColor={colors.error}
          />

          <InsightCard
            title="Your Energy Rhythm"
            description="You tend to feel most energized mid-morning after coffee. Late afternoon (2-4pm) is when you notice feeling drained."
            accentColor="#98AC64"
          />

          {/* Suggestions */}
          <Text style={styles.sectionTitle}>For Next Week</Text>
          <SuggestionDrawer suggestions={suggestions} onAdd={remove} onDismiss={remove} onUndo={undo} />

          {/* Learn More Carousel */}
          <LearnMoreCarousel items={LEARN_MORE_ITEMS} />
        </ScrollView>
      </SafeAreaView>

      <KyroScoreModal visible={showScoreModal} onClose={() => setShowScoreModal(false)} />
    </PaperBackground>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  headerTitle: {
    ...UI.screenTitle,
  },
  sectionTitle: {
    ...UI.sectionTitle,
    marginTop: spacing.md,
    marginBottom: spacing.md,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
  },

});

export default LearnScreen;
