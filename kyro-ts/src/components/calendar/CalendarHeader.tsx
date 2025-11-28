import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors, spacing, textStyles } from '../../theme';

interface DayItem {
  date: number;
  dayName: string;
  isSelected: boolean;
}

interface CalendarHeaderProps {
  month: string;
  year: number;
  days: DayItem[];
  onDayPress: (date: number) => void;
}

export const CalendarHeader: React.FC<CalendarHeaderProps> = ({
  month,
  year,
  days,
  onDayPress,
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.monthYear}>
        {month} {year}
      </Text>
      <View style={styles.daysRow}>
        {days.map((day) => (
          <TouchableOpacity
            key={day.date}
            onPress={() => onDayPress(day.date)}
            style={[
              styles.dayContainer,
              day.isSelected && styles.dayContainerSelected,
            ]}
          >
            <Text
              style={[
                styles.dayDate,
                day.isSelected && styles.dayDateSelected,
              ]}
            >
              {day.date}
            </Text>
            <Text
              style={[
                styles.dayName,
                day.isSelected && styles.dayNameSelected,
              ]}
            >
              {day.dayName}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
  monthYear: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  daysRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
  },
  dayContainer: {
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 6,
    minWidth: 42,
    borderRadius: 20,
  },
  dayContainerSelected: {
    backgroundColor: '#308B85',
  },
  dayDate: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: 2,
  },
  dayDateSelected: {
    color: '#FFFFFF',
  },
  dayName: {
    fontSize: 11,
    fontWeight: '500',
    color: colors.textSecondary,
  },
  dayNameSelected: {
    color: '#FFFFFF',
  },
});
