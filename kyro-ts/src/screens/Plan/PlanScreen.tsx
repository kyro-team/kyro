import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { ScreenContainer } from '../../components/layout/ScreenContainer';
import { colors, spacing, textStyles, borderRadius } from '../../theme';
import { PlanScreenProps } from '../../navigation/types';

/**
 * PlanScreen - Schedule and planning UI
 * Calendar view and task planning interface
 */
const PlanScreen: React.FC<PlanScreenProps> = () => {
  return (
    <ScreenContainer>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.title}>Plan</Text>
            <Text style={styles.subtitle}>Schedule & Tasks</Text>
          </View>

          <View style={styles.calendarPlaceholder}>
            <Text style={styles.placeholderText}>Calendar View</Text>
            <Text style={styles.placeholderSubtext}>
              Add your calendar component here
            </Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Today's Tasks</Text>

            {[1, 2, 3].map((item) => (
              <View key={item} style={styles.taskCard}>
                <Text style={styles.taskText}>Task {item}</Text>
                <Text style={styles.taskTime}>Placeholder task item</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  content: {
    paddingVertical: spacing.lg,
  },
  header: {
    marginBottom: spacing.xl,
  },
  title: {
    ...textStyles.heading,
    color: colors.paperLight,
    marginBottom: spacing.xs,
  },
  subtitle: {
    ...textStyles.body,
    color: colors.accentTeal,
  },
  calendarPlaceholder: {
    backgroundColor: colors.paperLight,
    borderRadius: borderRadius.rounded,
    padding: spacing.xl,
    marginBottom: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 200,
  },
  placeholderText: {
    ...textStyles.cardTitle,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  placeholderSubtext: {
    ...textStyles.body,
    color: colors.textSecondary,
  },
  section: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    ...textStyles.cardTitle,
    color: colors.paperLight,
    marginBottom: spacing.md,
  },
  taskCard: {
    backgroundColor: colors.paperLight,
    borderRadius: borderRadius.sm,
    padding: spacing.md,
    marginBottom: spacing.sm,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  taskText: {
    ...textStyles.body,
    color: colors.textPrimary,
    fontWeight: '500',
  },
  taskTime: {
    ...textStyles.caption,
    color: colors.textSecondary,
  },
});

export default PlanScreen;
