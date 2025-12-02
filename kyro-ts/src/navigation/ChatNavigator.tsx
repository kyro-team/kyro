import React from 'react';
import { createStackNavigator, TransitionPresets } from '@react-navigation/stack';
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

export type ChatStackParamList = {
  ChatOverview: undefined;
  ChatModeSelect: undefined;
  ChatMicReady: undefined;
  ChatListening: undefined;
  ChatAnythingElse: undefined;
  ChatThinking: { reflections?: string[]; userMessages?: string[] };
  ChatReflection: { reflections?: string[]; userMessages?: string[] };
  ChatSave: { reflections?: string[]; userMessages?: string[] };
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
        ...TransitionPresets.SlideFromRightIOS,
        transitionSpec: {
          open: {
            animation: 'spring',
            config: {
              stiffness: 1000,
              damping: 500,
              mass: 3,
              overshootClamping: true,
              restDisplacementThreshold: 0.01,
              restSpeedThreshold: 0.01,
            },
          },
          close: {
            animation: 'spring',
            config: {
              stiffness: 1000,
              damping: 500,
              mass: 3,
              overshootClamping: true,
              restDisplacementThreshold: 0.01,
              restSpeedThreshold: 0.01,
            },
          },
        },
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
        options={{
          ...TransitionPresets.ModalFadeTransition,
          cardStyle: { backgroundColor: 'transparent' },
        }}
      />
      <Stack.Screen name="ChatText" component={ChatTextScreen} />
      <Stack.Screen
        name="InputSwitching"
        component={InputSwitchingScreen}
        options={{
          ...TransitionPresets.ModalFadeTransition,
        }}
      />
      <Stack.Screen
        name="ViewReflection"
        component={ViewReflectionScreen}
        options={{
          ...TransitionPresets.ModalSlideFromBottomIOS,
        }}
      />
    </Stack.Navigator>
  );
};
