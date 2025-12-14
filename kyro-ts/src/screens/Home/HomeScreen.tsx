import React, { useState } from "react";
import {
  StyleSheet,
  ScrollView,
  ImageBackground,
  View,
  TouchableOpacity,
} from "react-native";
import { ScreenContainer } from "../../components/layout/ScreenContainer";
import { CalendarHeader } from "../../components/calendar/CalendarHeader";
import { EventBlock } from "../../components/calendar/EventBlock";
import { SuggestionDrawer } from "../../components/suggestions/SuggestionDrawer";
import { Event } from "../../components/calendar/EventCard";
import { Suggestion } from "../../components/suggestions/SuggestionCard";
import { colors, spacing, textStyles } from "../../theme";
import { HomeScreenProps } from "../../navigation/types";
import { supabase } from "../../lib/supabase";
import { useEffect } from "react";
import { Text } from "react-native";
import MaskGroup from "../../components/calendar/DynamicPrev";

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
  const [firstName, setFirstName] = useState<string | null>(null);
  const fetchProfile = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    const { data, error } = await supabase
      .from("profiles")
      .select("first_name")
      .eq("id", user.id)
      .single();

    if (!error && data) {
      setFirstName(data.first_name);
    }
  };
  useEffect(() => {
    fetchProfile();
  }, []);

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
        <View style={styles.scrollView}>
          <View style={{ paddingHorizontal: 18 }}>
            {firstName && (
              <Text style={styles.title}> Hello {firstName}, </Text>
            )}
            <Text style={styles.body}>
              Here's what you got coming up today!
            </Text>

            {/* <CalendarHeader
              month="November"
              year={2025}
              days={days}
              onDayPress={handleDayPress}
            /> */}
          </View>
          <MaskGroup />
          {/* <EventBlock events={events} /> */}

          <SuggestionDrawer
            suggestions={suggestions}
            onAddSuggestion={handleAddSuggestion}
            onDismissSuggestion={handleDismissSuggestion}
          />
        </View>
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
    display: "flex",
    paddingTop: 80, // Safe area padding for status bar
  },
  title: {
    fontSize: 40,
    fontFamily: "DMSans_900Black",
    color: "#3D2817",
    textAlign: "left",
    marginTop: spacing.lg,
  },
  body: {
    ...textStyles.body,
    marginBottom: spacing.lg,
    paddingLeft: 10,
  },
});

export default HomeScreen;
