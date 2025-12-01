import React from 'react';
import { View, Text, StyleSheet, ScrollView, ImageBackground } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { EventCard } from '../../components/plan/EventCard';
import { colors, spacing, FONT_FAMILIES } from '../../theme';

interface PlanTodayScreenProps {
  navigation: any;
}

// Static dummy data
const EVENTS = [
  {
    id: '1',
    time: '8:45am - 9:45am',
    title: 'Product Design Review',
    location: 'on Zoom',
    reflect: true,
  },
  {
    id: '2',
    time: '10:00am - 11:30am',
    title: 'Client Call',
    location: 'at the Office',
    kyroScore: 73,
  },
  {
    id: '3',
    time: '11:30am - 12:00pm',
    title: 'Hiring Interview',
    kyroScore: 67,
  },
  {
    id: '4',
    time: '12:30pm - 2:00pm',
    title: 'Coffee Chat w/ Song',
    warning: true,
    kyroScore: 50,
    warningMessage: 'According to the data over day, this event might be overwhelming.\n\nTons of play-after-play-flow, more casual talk requires emotional bandwidth. If it\'s right before an important call, it feels like it interrupts the calm enough.',
  },
];

const PlanTodayScreen: React.FC<PlanTodayScreenProps> = ({ navigation }) => {
  const handleEventPress = (event: any) => {
    navigation.navigate('EventDetails', { event });
  };

  return (
    <ImageBackground
      source={require('../../../assets/paper-texture.jpg')}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.container}>
        <SafeAreaView style={styles.safeArea} edges={['top']}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>TODAY</Text>
            <Text style={styles.date}>November 25th ›</Text>
          </View>

          {/* Events List */}
          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {EVENTS.map((event, index) => (
              <View key={event.id}>
                <EventCard
                  time={event.time}
                  title={event.title}
                  location={event.location}
                  kyroScore={event.kyroScore}
                  reflect={event.reflect}
                  warning={event.warning}
                  onPress={() => handleEventPress(event)}
                  onWarningPress={() => handleEventPress(event)}
                />
                {/* Teal Divider (except after last card) */}
                {index < EVENTS.length - 1 && <View style={styles.divider} />}
              </View>
            ))}
          </ScrollView>
        </SafeAreaView>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
  },
  title: {
    fontSize: 36,
    fontWeight: '700',
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: colors.textPrimary,
    letterSpacing: -0.5,
    marginBottom: spacing.xs,
  },
  date: {
    fontSize: 16,
    fontWeight: '600',
    fontFamily: FONT_FAMILIES.dmSansSemiBold,
    color: colors.textPrimary,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: 120,
  },
  divider: {
    height: 3,
    backgroundColor: colors.gradientTealStart,
    borderRadius: 99,
    marginVertical: spacing.xs,
  },
});

export default PlanTodayScreen;