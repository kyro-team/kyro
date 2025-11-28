import React, { useState } from "react";
import { StyleSheet, ScrollView, ImageBackground } from "react-native";
import { ScreenContainer } from "../../components/layout/ScreenContainer";
import { CalendarHeader } from "../../components/calendar/CalendarHeader";
import { EventBlock } from "../../components/calendar/EventBlock";
import { SuggestionDrawer } from "../../components/suggestions/SuggestionDrawer";
import { Event } from "../../components/calendar/EventCard";
import { Suggestion } from "../../components/suggestions/SuggestionCard";
import { colors } from "../../theme";
import { HomeScreenProps } from "../../navigation/types";

const HomeScreen: React.FC<HomeScreenProps> = () => {
  const [suggestions, setSuggestions] = useState<Suggestion[]>([
    {
      id: "1",
      icon: "💡",
      text: "You've got three meetings before your coffee chat with Song — Do you want to reschedule it to 1:30?",
    },
    {
      id: "2",
      icon: "⏰",
      text: "You've got twenty minutes between practice and dinner — Do you want to reschedule to tomorrow at 7:30?",
    },
  ]);

  const days = [
    { date: 23, dayName: "Sun", isSelected: false },
    { date: 24, dayName: "Mon", isSelected: false },
    { date: 25, dayName: "Tue", isSelected: true },
    { date: 26, dayName: "Wed", isSelected: false },
    { date: 27, dayName: "Thu", isSelected: false },
    { date: 28, dayName: "Fri", isSelected: false },
    { date: 29, dayName: "Sat", isSelected: false },
  ];

  const events: Event[] = [
    {
      id: "1",
      title: "Product Design Review",
      startTime: "8:45am",
      endTime: "9:25am",
    },
    {
      id: "2",
      title: "Client Call",
      startTime: "10:00am",
      endTime: "11:00am",
    },
    {
      id: "3",
      title: "Hiring Interview",
      startTime: "11:00pm",
      endTime: "12:00pm",
    },
    {
      id: "4",
      title: "Coffee Chat w/ Song",
      startTime: "12:30pm",
      endTime: "1:30pm",
    },
  ];

  const handleDayPress = (date: number) => {
    console.log("Selected date:", date);
    // TODO: Filter events by selected date
  };

  const handleAddSuggestion = (id: string) => {
    console.log("Add suggestion:", id);
    // Handle adding the suggestion
    setSuggestions(suggestions.filter((s) => s.id !== id));
  };

  const handleDismissSuggestion = (id: string) => {
    setSuggestions(suggestions.filter((s) => s.id !== id));
  };

  return (
    <ScreenContainer
      backgroundColor="transparent"
      useSafeArea={false}
      padding={false}
    >
      <ImageBackground
        source={require("../../../assets/paper-texture.jpg")}
        style={styles.backgroundImage}
        resizeMode="cover"
      >
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          bounces={false}
        >
          <CalendarHeader
            month="November"
            year={2025}
            days={days}
            onDayPress={handleDayPress}
          />

          <EventBlock events={events} />

          <SuggestionDrawer
            suggestions={suggestions}
            onAddSuggestion={handleAddSuggestion}
            onDismissSuggestion={handleDismissSuggestion}
          />
        </ScrollView>
      </ImageBackground>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    width: "100%",
    height: "100%",
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 40, // Safe area padding for status bar
  },
});

export default HomeScreen;
