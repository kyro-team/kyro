import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { BackButton } from '../../components/chat/BackButton';
import { ChatBubble } from '../../components/chat/ChatBubble';
import { PrimaryButton } from '../../components/chat/PrimaryButton';
import { FadeInView } from '../../components/animated/FadeInView';
import { ParallaxBackground } from '../../components/animated/ParallaxBackground';
import { colors, spacing, FONT_FAMILIES } from '../../theme';
import { generateInsights, type Insight } from '../../services/gemini';

interface ViewReflectionScreenProps {
  navigation: any;
  route: any;
}

const ViewReflectionScreen: React.FC<ViewReflectionScreenProps> = ({
  navigation,
  route,
}) => {
  const reflections = route.params?.reflections || [
    'You shared meaningful thoughts about your day.',
    'You took time to reflect on your experiences.',
    'You expressed important feelings and observations.',
  ];
  const userMessages = route.params?.userMessages || [];

  const [insights, setInsights] = useState<Insight[]>([]);
  const [isLoadingInsights, setIsLoadingInsights] = useState(true);

  useEffect(() => {
    loadInsights();
  }, []);

  const loadInsights = async () => {
    try {
      setIsLoadingInsights(true);
      const generatedInsights = await generateInsights(reflections, userMessages);
      setInsights(generatedInsights);
    } catch (error) {
      console.error('Error loading insights:', error);
      // Use fallback insights on error
      setInsights([
        {
          icon: 'people',
          title: 'Social connection',
          description: 'You shared meaningful moments with others.',
          color: '#157B7B',
        },
        {
          icon: 'flash',
          title: 'Energy levels',
          description: 'You noticed patterns in your vitality throughout the day.',
          color: '#C17B5E',
        },
        {
          icon: 'star',
          title: 'Daily reflection',
          description: 'You took time to think about your experiences.',
          color: '#8B6F47',
        },
      ]);
    } finally {
      setIsLoadingInsights(false);
    }
  };

  const handleBack = () => {
    navigation.navigate('Home');
  };

  const handleHome = () => {
    navigation.navigate('Home');
  };

  return (
    <ParallaxBackground
      source={require('../../../assets/reflection_background.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <BackButton onPress={handleBack} />
      <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <FadeInView delay={50} style={styles.header}>
            <View>
              <Text style={styles.title}>Your reflection</Text>
              <Text style={styles.date}>Today at 11:04 PM</Text>
            </View>
          </FadeInView>

          {/* Key Insights Section */}
          <FadeInView delay={100} style={styles.insightsSection}>
            <Text style={styles.sectionTitle}>Key insights</Text>
            <Text style={styles.sectionSubtitle}>
              Patterns we noticed from your reflection
            </Text>

            {isLoadingInsights ? (
              <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={colors.textPrimary} />
                <Text style={styles.loadingText}>Generating insights...</Text>
              </View>
            ) : (
              <View style={styles.insightsGrid}>
                {insights.map((insight, index) => (
                  <View key={index} style={styles.insightCard}>
                    <View
                      style={[
                        styles.insightIconContainer,
                        { backgroundColor: insight.color + '20' },
                      ]}
                    >
                      <Ionicons
                        name={insight.icon as any}
                        size={24}
                        color={insight.color}
                      />
                    </View>
                    <Text style={styles.insightTitle}>{insight.title}</Text>
                    <Text style={styles.insightDescription}>
                      {insight.description}
                    </Text>
                  </View>
                ))}
              </View>
            )}
          </FadeInView>

          {/* Your Thoughts Section */}
          <FadeInView delay={150} style={styles.thoughtsSection}>
            <Text style={styles.sectionTitle}>Your thoughts</Text>
            <View style={styles.reflectionsContainer}>
              {reflections.map((reflection: string, index: number) => (
                <ChatBubble key={index} style={styles.reflectionBubble}>
                  <Text style={styles.reflectionText}>{reflection}</Text>
                </ChatBubble>
              ))}
            </View>
          </FadeInView>

          {/* Action Button */}
          <FadeInView delay={200}>
            <PrimaryButton
            label="Back to home"
            onPress={handleHome}
            variant="secondary"
            style={styles.homeButton}
          />
          </FadeInView>
        </ScrollView>
      </SafeAreaView>
    </ParallaxBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    paddingBottom: spacing.xxxl,
  },
  header: {
    marginBottom: spacing.xl,
  },
  title: {
    fontSize: 42,
    fontWeight: '700',
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  date: {
    fontSize: 14,
    fontWeight: '400',
    fontFamily: FONT_FAMILIES.dmSansRegular,
    color: colors.textSecondary,
  },
  insightsSection: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '700',
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  sectionSubtitle: {
    fontSize: 14,
    fontWeight: '400',
    fontFamily: FONT_FAMILIES.dmSansRegular,
    color: colors.textSecondary,
    marginBottom: spacing.lg,
  },
  insightsGrid: {
    gap: spacing.md,
  },
  insightCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 16,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(59, 36, 24, 0.1)',
  },
  insightIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  insightTitle: {
    fontSize: 18,
    fontWeight: '600',
    fontFamily: FONT_FAMILIES.dmSansSemiBold,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  insightDescription: {
    fontSize: 14,
    fontWeight: '400',
    fontFamily: FONT_FAMILIES.dmSansRegular,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  thoughtsSection: {
    marginBottom: spacing.xl,
  },
  reflectionsContainer: {
    gap: spacing.md,
  },
  reflectionBubble: {
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.xl,
  },
  reflectionText: {
    fontSize: 16,
    fontWeight: '400',
    fontFamily: FONT_FAMILIES.dmSansRegular,
    color: colors.textPrimary,
    lineHeight: 24,
  },
  homeButton: {
    alignSelf: 'center',
    minWidth: 200,
  },
  loadingContainer: {
    paddingVertical: spacing.xxxl,
    alignItems: 'center',
    gap: spacing.md,
  },
  loadingText: {
    fontSize: 16,
    fontWeight: '500',
    fontFamily: FONT_FAMILIES.dmSansMedium,
    color: colors.textSecondary,
  },
});

export default ViewReflectionScreen;
