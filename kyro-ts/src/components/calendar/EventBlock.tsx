import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { EventCard, Event } from './EventCard';
import { spacing } from '../../theme';

interface EventBlockProps {
  events: Event[];
}

export const EventBlock: React.FC<EventBlockProps> = ({ events }) => {
  return (
    <View style={styles.container}>
      <View style={styles.eventsContainer}>
        {events.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#308B85',
    borderRadius: 28,
    marginHorizontal: spacing.lg,
    padding: 16,
    marginBottom: spacing.lg,
  },
  eventsContainer: {
    gap: 0,
  },
});
