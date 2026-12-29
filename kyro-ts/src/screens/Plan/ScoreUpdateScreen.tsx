import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { KyroScoreBadge } from '../../components/plan/KyroScoreBadge';
import { PrimaryButton } from '../../components/chat/PrimaryButton';
import { PaperBackground } from '../../components/layout/PaperBackground';
import { colors, spacing, FONT_FAMILIES, UI } from '../../theme';

interface ScoreUpdateScreenProps {
  navigation: any;
  route: any;
}

const ScoreUpdateScreen: React.FC<ScoreUpdateScreenProps> = ({ navigation, route }) => {
  const { oldScore = 0, newScore = 0, scoreDiff = 0 } = route.params || {};

  const handleBackToCalendar = () => {
    navigation.navigate('PlanToday');
  };

  return (
    <PaperBackground variant="calm">
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <View style={styles.content}>
          {/* Title */}
          <View style={styles.titleContainer}>
            <Text style={styles.title}>
              {scoreDiff > 0
                ? 'You rescheduled\n& raised your\nKYRO score!'
                : 'Your event\nhas moved'}
            </Text>
          </View>

          {/* Score Display */}
          <View style={styles.scoreContainer}>
            <KyroScoreBadge score={newScore} size="large" />
            {scoreDiff > 0 && (
              <View style={styles.scoreDiffBadge}>
                <Text style={styles.scoreDiffText}>+{scoreDiff}</Text>
              </View>
            )}
            <Text style={styles.from}>
              {scoreDiff === 0 ? 'Same as before' : `${scoreDiff > 0 ? 'Up' : 'Down'} from ${oldScore}`}
            </Text>
          </View>

          {/* Back Button */}
          <PrimaryButton label="Back to Calendar" onPress={handleBackToCalendar} />
        </View>
      </SafeAreaView>
    </PaperBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    justifyContent: 'space-between',
    paddingBottom: spacing.xxxl,
  },
  titleContainer: {
    marginTop: spacing.xxxl * 2,
  },
  title: {
    ...UI.screenTitle,
  },
  scoreContainer: {
    alignItems: 'center',
    position: 'relative',
  },
  from: {
    fontSize: 16,
    lineHeight: 22,
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: colors.textOnDark,
    marginTop: spacing.md,
  },
  scoreDiffBadge: {
    position: 'absolute',
    top: -10,
    right: '30%',
    backgroundColor: colors.accentGreen,
    borderRadius: 20,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  scoreDiffText: {
    fontSize: 18,
    fontWeight: '700',
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: colors.textOnDark,
  },
});

export default ScoreUpdateScreen;