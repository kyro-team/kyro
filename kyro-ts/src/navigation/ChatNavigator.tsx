import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { dissolve, DISSOLVE_TIMING } from './transitions';
import ChatOverviewScreen from '../screens/Chat/ChatOverviewScreen';
import ChatModeSelectScreen from '../screens/Chat/ChatModeSelectScreen';
import ChatMicReadyScreen from '../screens/Chat/ChatMicReadyScreen';
import ChatListeningScreen from '../screens/Chat/ChatListeningScreen';
import ChatAnythingElseScreen from '../screens/Chat/ChatAnythingElseScreen';
import ChatThinkingScreen from '../screens/Chat/ChatThinkingScreen';
import ChatReflectionScreen from '../screens/Chat/ChatReflectionScreen';
import ChatSaveScreen from '../screens/Chat/ChatSaveScreen';
import ChatConfirmationScreen from '../screens/Chat/ChatConfirmationScreen';
import ChatTextScreen from '../screens/Chat/ChatTextScreen';
import InputSwitchingScreen from '../screens/Chat/InputSwitchingScreen';
import ViewReflectionScreen from '../screens/Chat/ViewReflectionScreen';
import type { ReflectionItem } from '../../types/reflections';

type ReflectionParams = {
  reflections?: string[];
  reflectionItems?: ReflectionItem[] | null;
  userMessages?: string[];
  transcript?: string;
};

export type ChatStackParamList = {
  ChatOverview: undefined;
  ChatModeSelect: undefined;
  ChatMicReady: undefined;
  ChatListening: undefined;
  ChatAnythingElse: undefined;
  ChatThinking: { userMessages?: string[] };
  ChatReflection: ReflectionParams;
  ChatSave: ReflectionParams;
  ChatConfirmation: {
    action: 'deleted' | 'saved';
    reflections?: string[];
    userMessages?: string[];
  };
  ChatText: undefined;
  InputSwitching: { mode: 'chat' | 'speech' };
  ViewReflection: { reflections?: string[]; userMessages?: string[] };
};

const Stack = createStackNavigator<ChatStackParamList>();

export const ChatNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        cardStyle: { backgroundColor: 'transparent' },
        gestureEnabled: true,
        // Screens share one background, so they dissolve like the Figma prototype
        cardStyleInterpolator: dissolve,
        transitionSpec: DISSOLVE_TIMING,
      }}
    >
      <Stack.Screen name="ChatOverview" component={ChatOverviewScreen} />
      <Stack.Screen name="ChatModeSelect" component={ChatModeSelectScreen} />
      <Stack.Screen name="ChatMicReady" component={ChatMicReadyScreen} />
      <Stack.Screen name="ChatListening" component={ChatListeningScreen} />
      <Stack.Screen name="ChatAnythingElse" component={ChatAnythingElseScreen} />
      <Stack.Screen name="ChatThinking" component={ChatThinkingScreen} />
      <Stack.Screen name="ChatReflection" component={ChatReflectionScreen} />
      <Stack.Screen name="ChatSave" component={ChatSaveScreen} />
      <Stack.Screen
        name="ChatConfirmation"
        component={ChatConfirmationScreen}
      />
      <Stack.Screen name="ChatText" component={ChatTextScreen} />
      <Stack.Screen
        name="InputSwitching"
        component={InputSwitchingScreen}
      />
      <Stack.Screen
        name="ViewReflection"
        component={ViewReflectionScreen}
      />
    </Stack.Navigator>
  );
};
