import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
  ImageSourcePropType,
} from 'react-native';
import { colors, spacing, radii, shadows, FONT_FAMILIES } from '../../theme';

interface LearnMoreItem {
  id: string;
  title: string;
  imageUrl?: ImageSourcePropType;
  backgroundColor: string;
  content?: {
    title: string;
    description: string;
  };
}

interface LearnMoreCarouselProps {
  items: LearnMoreItem[];
}

// Default content for each item
const DEFAULT_CONTENT: Record<string, { title: string; description: string }> = {
  '1': {
    title: 'Mood and Music',
    description:
      'Music has a powerful effect on your emotional state. Studies show that listening to upbeat music can boost your mood, while calming melodies help reduce stress. Your playlist choices can be a tool for emotional regulation throughout your day.',
  },
  '2': {
    title: 'Energy & Kindness',
    description:
      'Acts of kindness, whether giving or receiving, create positive energy cycles. When you\'re kind to others, your brain releases oxytocin and serotonin, naturally boosting your mood and energy levels. Small gestures of kindness can significantly impact your overall wellbeing.',
  },
  '3': {
    title: 'Your Brain, Your Heart, and Your Energy',
    description:
      'Your brain, heart, and energy levels are deeply interconnected. When you\'re stressed, your heart rate increases and your brain\'s stress response drains your energy. Learning to recognize these connections helps you take better care of yourself and prevent burnout.',
  },
  '4': {
    title: 'Learning Laughter',
    description:
      'Laughter is a natural stress reliever that releases endorphins and reduces cortisol levels. Even forced laughter can trigger genuine positive emotions. Starting your day with something that makes you laugh can set a positive tone for the hours ahead.',
  },
};

export const LearnMoreCarousel: React.FC<LearnMoreCarouselProps> = ({ items }) => {
  const [selectedItem, setSelectedItem] = useState<LearnMoreItem | null>(null);

  const handleCardPress = (item: LearnMoreItem) => {
    setSelectedItem(item);
  };

  const handleCloseModal = () => {
    setSelectedItem(null);
  };

  const getAbbreviation = (title: string): string => {
    const words = title.split(' ');
    if (words.length >= 2) {
      return (words[0][0] + words[1][0]).toUpperCase();
    }
    return title.substring(0, 2).toUpperCase();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Learn More</Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {items.map((item, index) => (
          <TouchableOpacity
            key={item.id}
            style={[
              styles.card,
              { backgroundColor: item.backgroundColor },
              index === 0 && styles.firstCard,
            ]}
            onPress={() => handleCardPress(item)}
            activeOpacity={0.7}
          >
            {/* Abbreviation */}
            <View style={styles.illustration}>
              <Text style={styles.abbreviationText}>
                {getAbbreviation(item.title)}
              </Text>
            </View>

            <View style={styles.cardContent}>
              <Text style={styles.cardTitle} numberOfLines={2}>
                {item.title}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Info Modal */}
      <Modal
        visible={selectedItem !== null}
        transparent
        animationType="fade"
        onRequestClose={handleCloseModal}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>
              {selectedItem?.content?.title || DEFAULT_CONTENT[selectedItem?.id || '1']?.title}
            </Text>
            <Text style={styles.modalDescription}>
              {selectedItem?.content?.description || DEFAULT_CONTENT[selectedItem?.id || '1']?.description}
            </Text>
            <TouchableOpacity style={styles.okButton} onPress={handleCloseModal}>
              <Text style={styles.okButtonText}>OK</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    fontSize: 28,
    fontWeight: '700',
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: colors.textPrimary,
    marginBottom: spacing.md,
    paddingHorizontal: spacing.lg,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
  },
  card: {
    width: 160,
    height: 220,
    borderRadius: radii.xl,
    padding: spacing.md,
    ...shadows.card,
  },
  firstCard: {
    marginLeft: 0,
  },
  illustration: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  abbreviationText: {
    fontSize: 64,
    fontWeight: '700',
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: 'rgba(0, 0, 0, 0.15)',
  },
  cardContent: {
    paddingTop: spacing.sm,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: colors.textPrimary,
    textAlign: 'center',
    lineHeight: 20,
  },

  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },
  modalContent: {
    backgroundColor: colors.paperLight,
    borderRadius: radii.xxl,
    padding: spacing.xl,
    width: '100%',
    maxWidth: 400,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: '700',
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  modalDescription: {
    fontSize: 16,
    fontWeight: '400',
    fontFamily: FONT_FAMILIES.dmSansRegular,
    color: colors.textPrimary,
    lineHeight: 24,
    marginBottom: spacing.md,
  },
  okButton: {
    backgroundColor: colors.primaryTeal,
    borderRadius: radii.pill,
    paddingVertical: spacing.md,
    alignItems: 'center',
    marginTop: spacing.md,
  },
  okButtonText: {
    fontSize: 16,
    fontWeight: '600',
    fontFamily: FONT_FAMILIES.dmSansSemiBold,
    color: colors.paperLight,
  },
});