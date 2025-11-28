import React from 'react';
import { View, Text, StyleSheet, ScrollView, ImageSourcePropType } from 'react-native';
import { colors, spacing, radii, shadows } from '../../theme';

interface LearnMoreItem {
  id: string;
  title: string;
  imageUrl?: ImageSourcePropType;
  backgroundColor: string;
}

interface LearnMoreCarouselProps {
  items: LearnMoreItem[];
}

export const LearnMoreCarousel: React.FC<LearnMoreCarouselProps> = ({ items }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Learn More</Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {items.map((item, index) => (
          <View
            key={item.id}
            style={[
              styles.card,
              { backgroundColor: item.backgroundColor },
              index === 0 && styles.firstCard,
            ]}
          >
            {/* Placeholder for illustration */}
            <View style={styles.illustration}>
              <Text style={styles.placeholderText}>{item.title.slice(0, 2)}</Text>
            </View>

            <View style={styles.cardContent}>
              <Text style={styles.cardTitle} numberOfLines={2}>
                {item.title}
              </Text>
            </View>
          </View>
        ))}
      </ScrollView>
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
  placeholderText: {
    fontSize: 32,
    fontWeight: '700',
    color: colors.textPrimary,
    opacity: 0.3,
  },
  cardContent: {
    paddingTop: spacing.sm,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
    textAlign: 'center',
    lineHeight: 20,
  },
});
