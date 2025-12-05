import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ImageBackground } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { KyroScoreBadge } from '../../components/plan/KyroScoreBadge';
import { colors, spacing, FONT_FAMILIES } from '../../theme';

interface ScoreUpdateScreenProps {
  navigation: any;
  route: any;
}

const ScoreUpdateScreen: React.FC<ScoreUpdateScreenProps> = ({ navigation, route }) => {
  const { oldScore = 73, newScore = 88, scoreDiff = 15 } = route.params || {};

  const handleBackToCalendar = () => {
    navigation.navigate('PlanToday');
  };

  return (
    <ImageBackground
      source={require('../../../assets/paper-texture.jpg')}
      style={styles.background}
      resizeMode="cover"
    >
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <View style={styles.content}>
          {/* Title */}
          <View style={styles.titleContainer}>
            <Text style={styles.title}>
              You rescheduled &{'\n'}changed your{'\n'}KYRO score!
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
          </View>

          {/* Back Button */}
          <TouchableOpacity style={styles.backButton} onPress={handleBackToCalendar}>
            <Text style={styles.backButtonText}>Back to Calendar</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </ImageBackground>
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
    fontSize: 42,
    fontWeight: '700',
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: colors.textPrimary,
    lineHeight: 50,
  },
  scoreContainer: {
    alignItems: 'center',
    position: 'relative',
  },
  scoreDiffBadge: {
    position: 'absolute',
    top: -10,
    right: '30%',
    backgroundColor: colors.accentGreen,
    borderWidth: 2.5,
    borderColor: colors.textPrimary,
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
    color: colors.textPrimary,
  },
  backButton: {
    backgroundColor: colors.primaryTeal,
    borderWidth: 2.5,
    borderColor: colors.textPrimary,
    borderRadius: 100,
    paddingVertical: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  backButtonText: {
    fontSize: 16,
    fontWeight: '600',
    fontFamily: FONT_FAMILIES.dmSansSemiBold,
    color: colors.paperLight,
  },
});

export default ScoreUpdateScreen;