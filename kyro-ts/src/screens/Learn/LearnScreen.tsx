import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Modal,
  TouchableOpacity,
  ImageBackground,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ThisWeekCard } from "../../components/learn/ThisWeekCard";
import { InsightCard } from "../../components/learn/InsightCard";
import { SuggestionList } from "../../components/learn/SuggestionList";
import { LearnMoreCarousel } from "../../components/learn/LearnMoreCarousel";
import { colors, spacing, radii, FONT_FAMILIES } from "../../theme";

// Import lesson icons
import MoodAndMusicIcon from "../../../assets/lessons-icons/mood-and-music.svg";
import EnergyIcon from "../../../assets/lessons-icons/energy.svg";
import BrainIcon from "../../../assets/lessons-icons/brain.svg";
import LaughterIcon from "../../../assets/lessons-icons/laughter.svg";

interface LearnScreenProps {
  navigation: any;
}

// Static data
const SUGGESTIONS = [
  {
    id: "1",
    text: "Try scheduling team meetings after lunch when you're more energized, not first thing in the morning.",
  },
  {
    id: "2",
    text: "You have 4 group project hours scheduled. Consider blocking 15 minutes before each session for solo prep to feel less overwhelmed.",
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

const LearnScreen: React.FC<LearnScreenProps> = ({ navigation }) => {
  const [showScoreModal, setShowScoreModal] = useState(false);

  const handleAddSuggestion = (id: string) => {
    console.log("Add suggestion:", id);
  };

  const handleDismissSuggestion = (id: string) => {
    console.log("Dismiss suggestion:", id);
  };

  return (
    <ImageBackground
      source={require("../../../assets/paper-texture.jpg")}
      style={styles.container}
      resizeMode="cover"
    >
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
            dateRange="November 2nd – November 8th"
            score={80}
            scoreChange={7}
            scoreDescription="You are currently very cognizant of the potential stressed in your work and have been prioritizing rest and recovery. Nice job!"
            zoneTitle="You're in the Green Zone!"
            zoneDescription="This means you're in a great place to combat burnout, if necessary."
            ctaText="Take 10 minutes to do something that restores your energy. You're doing really, really high."
            onScoreInfoPress={() => setShowScoreModal(true)}
          />

          {/* Insight Cards */}
          <InsightCard
            title="Social lunches and creative work"
            description="consistently boost your mood. You've had 3 energizing social events this week."
            accentColor="#5A9B93"
          />

          <InsightCard
            title="What Drains You"
            description="Group project work tends to leave you feeling stressed and exhausted. Consider breaking these into smaller chunks with breaks in between."
            accentColor="#C17A6F"
          />

          <InsightCard
            title="Your Energy Rhythm"
            description="You tend to feel most energized mid-morning after coffee. Late afternoon (2-4pm) is when you notice feeling drained."
            accentColor="#A8C59A"
          />

          {/* Suggestions */}
          <SuggestionList
            suggestions={SUGGESTIONS}
            onAdd={handleAddSuggestion}
            onDismiss={handleDismissSuggestion}
          />

          {/* Learn More Carousel */}
          <LearnMoreCarousel items={LEARN_MORE_ITEMS} />
        </ScrollView>
      </SafeAreaView>

      {/* Kyro Score Modal */}
      <Modal
        visible={showScoreModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowScoreModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>What's a Kyro Score?</Text>
            <Text style={styles.modalDescription}>
              Your score reflects how well you're listening to yourself. It
              measures whether you're noticing your emotional patterns and
              scheduling in ways that prevent burnout.
            </Text>
            <Text style={styles.modalDescription}>
              Higher scores mean you're staying aware and taking action when you
              need rest. It's about self-awareness, not "productivity".
            </Text>
            <TouchableOpacity
              style={styles.okButton}
              onPress={() => setShowScoreModal(false)}
            >
              <Text style={styles.okButtonText}>OK</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.paperLight,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "700",
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: colors.textPrimary,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: 120,
  },

  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: spacing.xl,
  },
  modalContent: {
    backgroundColor: colors.paperLight,
    borderRadius: radii.xxl,
    padding: spacing.xl,
    width: "100%",
    maxWidth: 400,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: "700",
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  modalDescription: {
    fontSize: 16,
    fontWeight: "400",
    fontFamily: FONT_FAMILIES.dmSansRegular,
    color: colors.textPrimary,
    lineHeight: 24,
    marginBottom: spacing.md,
  },
  okButton: {
    backgroundColor: colors.primaryTeal,
    borderRadius: radii.pill,
    paddingVertical: spacing.md,
    alignItems: "center",
    marginTop: spacing.md,
  },
  okButtonText: {
    fontSize: 16,
    fontWeight: "600",
    fontFamily: FONT_FAMILIES.dmSansSemiBold,
    color: colors.paperLight,
  },
});

export default LearnScreen;
