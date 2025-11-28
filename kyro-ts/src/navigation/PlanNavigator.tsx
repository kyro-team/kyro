import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import PlanTodayScreen from '../screens/Plan/PlanTodayScreen';
import EventDetailsScreen from '../screens/Plan/EventDetailsScreen';
import RescheduleScreen from '../screens/Plan/RescheduleScreen';
import ScoreUpdateScreen from '../screens/Plan/ScoreUpdateScreen';

export type PlanStackParamList = {
  PlanToday: undefined;
  EventDetails: { event: any };
  Reschedule: { event: any };
  ScoreUpdate: { event: any; oldScore: number; newScore: number; scoreDiff: number };
};

const Stack = createStackNavigator<PlanStackParamList>();

export const PlanNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        cardStyleInterpolator: ({ current, layouts }) => {
          return {
            cardStyle: {
              transform: [
                {
                  translateX: current.progress.interpolate({
                    inputRange: [0, 1],
                    outputRange: [layouts.screen.width, 0],
                  }),
                },
              ],
            },
          };
        },
      }}
    >
      <Stack.Screen name="PlanToday" component={PlanTodayScreen} />
      <Stack.Screen name="EventDetails" component={EventDetailsScreen} />
      <Stack.Screen name="Reschedule" component={RescheduleScreen} />
      <Stack.Screen name="ScoreUpdate" component={ScoreUpdateScreen} />
    </Stack.Navigator>
  );
};
