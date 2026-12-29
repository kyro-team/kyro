import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ImageSourcePropType,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { InfoModal } from '../layout/InfoModal';
import { colors, spacing, radii, shadows, FONT_FAMILIES, UI } from '../../theme';

interface LearnMoreItem {
  id: string;
  title: string;
  imageUrl?: ImageSourcePropType;
  icon?: React.ComponentType<any>;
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

  const [completed, setCompleted] = useState<string[]>([]);
  const content = selectedItem && (selectedItem.content || DEFAULT_CONTENT[selectedItem.id]);
  const isDone = !!selectedItem && completed.includes(selectedItem.id);

  const handleComplete = () => {
    if (selectedItem && !isDone) setCompleted([...completed, selectedItem.id]);
    handleCloseModal();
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
      <Text style={styles.progress}>{completed.length} of {items.length} lessons completed</Text>

      <ScrollView
        horizontal
        style={styles.carousel}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {items.map((item, index) => (
          <TouchableOpacity
            key={item.id}
            style={[
              styles.card,
              index === 0 && styles.firstCard,
            ]}
            onPress={() => handleCardPress(item)}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel={`${item.title}${completed.includes(item.id) ? ', completed' : ''}`}
          >
            {item.icon ? (
              <item.icon width="100%" height="100%" preserveAspectRatio="xMidYMid slice" />
            ) : (
              <View style={[styles.placeholderCard, { backgroundColor: item.backgroundColor }]}>
                <Text style={styles.abbreviationText}>
                  {getAbbreviation(item.title)}
                </Text>
              </View>
            )}
            {completed.includes(item.id) && (
              <View style={styles.done}>
                <Ionicons name="checkmark" size={16} color={colors.textOnDark} />
                <Text style={styles.doneText}>Completed</Text>
              </View>
            )}
          </TouchableOpacity>
        ))}
      </ScrollView>

      <InfoModal
        visible={selectedItem !== null}
        title={content?.title ?? ''}
        paragraphs={content ? [content.description] : []}
        buttonLabel={isDone ? 'Completed. Close' : 'Mark as complete'}
        onClose={handleCloseModal}
        onButtonPress={handleComplete}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    ...UI.sectionTitle,
    marginTop: spacing.xl,
  },
  carousel: {
    marginHorizontal: -spacing.lg, // cards scroll to the screen edge
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
  },
  card: {
    width: 200,
    height: 280,
    borderRadius: 24,
    overflow: 'hidden',
    ...shadows.card,
  },
  firstCard: {
    marginLeft: 0,
  },
  placeholderCard: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  abbreviationText: {
    fontSize: 64,
    fontWeight: '700',
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: 'rgba(0, 0, 0, 0.15)',
  },

  progress: {
    fontSize: 15,
    lineHeight: 21,
    fontFamily: FONT_FAMILIES.dmSansMedium,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  done: {
    position: 'absolute',
    left: 12,
    bottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.primaryTeal,
    borderRadius: 16,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  doneText: { fontSize: 14, fontFamily: FONT_FAMILIES.dmSansBold, color: colors.textOnDark },
});