import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { StyleSheet, View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { TabParamList } from "./types";
import { haptics } from "../utils/haptics";

// Import screens
import HomeScreen from "../screens/Home/HomeScreen";
import LearnScreen from "../screens/Learn/LearnScreen";
import Profile from "../screens/Profile";

import { ChatNavigator } from "./ChatNavigator";
import { PlanNavigator } from "./PlanNavigator";
import { Grain } from "../components/layout/PaperBackground";
import { colors, FONT_FAMILIES } from "../theme";

const Tab = createBottomTabNavigator<TabParamList>();

interface TabIconProps {
  focused: boolean;
  iconName: keyof typeof Ionicons.glyphMap;
  label: string;
  isCenter?: boolean;
}

const TabIcon: React.FC<TabIconProps> = ({ focused, iconName, label }) => {
  React.useEffect(() => {
    if (focused) {
      haptics.selection();
    }
  }, [focused]);

  return (
    <View style={styles.tabItem}>
      <Ionicons
        name={iconName}
        size={28}
        color={focused ? colors.textPrimary : "#5F5442"}
      />
      <Text
        style={[styles.tabLabel, { color: focused ? colors.textPrimary : "#5F5442" }]}
      >
        {label}
      </Text>
    </View>
  );
};

export const RootNavigatorTabs: React.FC = () => {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: styles.tabBar,
        tabBarBackground: () => <Grain />,
        animation: "fade",
        tabBarHideOnKeyboard: true,
      }}
    >
      <Tab.Screen
        name="Talk"
        component={ChatNavigator}
        options={{
          tabBarAccessibilityLabel: "Chat",
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} iconName="chatbubbles" label="CHAT" />
          ),
        }}
      />
      <Tab.Screen
        name="Plan"
        component={PlanNavigator}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon
              focused={focused}
              iconName="calendar-outline"
              label="PLAN"
            />
          ),
        }}
      />
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} iconName="home" label="HOME" />
          ),
        }}
      />
      <Tab.Screen
        name="Learn"
        component={LearnScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} iconName="bulb" label="LEARN" />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={Profile}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} iconName="person" label="PROFILE" />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: colors.paperLight,
    height: 80,
    paddingTop: 8,
    paddingBottom: 2,
    borderTopWidth: 0,
    elevation: 0,
    shadowOpacity: 0,
  },
  tabItem: {
    alignItems: "center",
    justifyContent: "center",
    gap: 3,
    minWidth: 70,
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: "600",
    fontFamily: FONT_FAMILIES.dmSansSemiBold,
    letterSpacing: 0.2,
  },
});
