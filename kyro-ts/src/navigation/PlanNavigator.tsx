import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { dissolve, DISSOLVE_TIMING } from './transitions';
import PlanTodayScreen from '../screens/Plan/PlanTodayScreen';
import EventDetailsScreen from '../screens/Plan/EventDetailsScreen';
import RescheduleScreen from '../screens/Plan/RescheduleScreen';
import ScoreUpdateScreen from '../screens/Plan/ScoreUpdateScreen';

export type PlanStackParamList = {
  PlanToday: undefined;
  EventDetails: { eventId: string };
  Reschedule: { eventId: string };
  ScoreUpdate: { oldScore: number; newScore: number; scoreDiff: number };
};

const Stack = createStackNavigator<PlanStackParamList>();

export const PlanNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        cardStyleInterpolator: dissolve,
        transitionSpec: DISSOLVE_TIMING,
      }}
    >
      <Stack.Screen name="PlanToday" component={PlanTodayScreen} />
      <Stack.Screen name="EventDetails" component={EventDetailsScreen} />
      <Stack.Screen name="Reschedule" component={RescheduleScreen} />
      <Stack.Screen name="ScoreUpdate" component={ScoreUpdateScreen} />
    </Stack.Navigator>
  );
};
