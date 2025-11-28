import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { EventDetailsCard } from '../../components/plan/EventDetailsCard';
import { KyroScoreModal } from '../../components/plan/KyroScoreModal';
import { colors, spacing } from '../../theme';

interface EventDetailsScreenProps {
  navigation: any;
  route: any;
}

const EventDetailsScreen: React.FC<EventDetailsScreenProps> = ({ navigation, route }) => {
  const [showScoreModal, setShowScoreModal] = useState(false);

  // Get event data from route params or use default
  const event = route.params?.event || {
    id: '1',
    title: 'Client Call',
    subtitle: 'at the Office',
    time: '10:00am - 11:30am',
    kyroScore: 73,
    warningText: 'You usually feel rushed after this event, but it\'s necessary given your priorities.',
    suggestionText: 'In the context of your day, this might feel a bit unnecessary. Would you like Kyro to schedule a 20-minute break before this event?',
  };

  const handleBack = () => {
    navigation.goBack();
  };

  const handleScorePress = () => {
    setShowScoreModal(true);
  };

  const handleIgnore = () => {
    navigation.goBack();
  };

  const handleApply = () => {
    navigation.navigate('Reschedule', { event });
  };

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={handleBack} style={styles.backButton}>
            <Ionicons name="arrow-back" size={28} color={colors.textPrimary} />
          </TouchableOpacity>
          <TouchableOpacity onPress={handleScorePress} style={styles.scoreInfoButton}>
            <Ionicons name="information-circle" size={28} color={colors.textPrimary} />
          </TouchableOpacity>
        </View>

        {/* Content */}
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <EventDetailsCard
            title={event.title}
            subtitle={event.subtitle}
            time={event.time}
            warningText={event.warningText}
            suggestionText={event.suggestionText}
            kyroScore={event.kyroScore}
            onIgnore={handleIgnore}
            onApply={handleApply}
          />
        </ScrollView>
      </SafeAreaView>

      {/* Kyro Score Modal */}
      <KyroScoreModal
        visible={showScoreModal}
        onClose={() => setShowScoreModal(false)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundTeal,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  backButton: {
    padding: spacing.xs,
  },
  scoreInfoButton: {
    padding: spacing.xs,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.lg,
  },
});

export default EventDetailsScreen;
