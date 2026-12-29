import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing, FONT_FAMILIES } from '../../theme';

export interface Event {
  id: string;
  title: string;
  startTime: string;
  endTime: string;
}

interface EventCardProps {
  event: Event;
}

export const EventCard: React.FC<EventCardProps> = ({ event }) => {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>{event.title}</Text>
        <Text style={styles.time}>
          {event.startTime} - {event.endTime}
        </Text>
      </View>
      <View style={styles.divider} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.paperLight,
    borderRadius: 12,
    marginBottom: 8,
    overflow: 'hidden',
  },
  content: {
    padding: 12,
    paddingBottom: 10,
  },
  title: {
    fontSize: 15,
    fontWeight: '600',
    fontFamily: FONT_FAMILIES.dmSansSemiBold,
    color: colors.textPrimary,
    marginBottom: 4,
  },
  time: {
    fontSize: 13,
    fontWeight: '400',
    fontFamily: FONT_FAMILIES.dmSansRegular,
    color: colors.textSecondary,
  },
  divider: {
    height: 2,
    backgroundColor: colors.textPrimary,
    width: '100%',
  },
});
