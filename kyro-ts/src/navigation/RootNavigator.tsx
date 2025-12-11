import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import LoginScreen from "../screens/Auth/LoginScreen";
import { RootNavigatorTabs } from "./RootNavigatorTabs";

const Stack = createNativeStackNavigator();

export const RootNavigator = () => {
  // replace with your real auth state
  const user = null;

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {user ? (
        <Stack.Screen name="MainTabs" component={RootNavigatorTabs} />
      ) : (
        <Stack.Screen name="Login" component={LoginScreen} />
      )}
    </Stack.Navigator>
  );
};
