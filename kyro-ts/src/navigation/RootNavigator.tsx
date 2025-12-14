import React, { useContext } from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import LoginScreen from "../screens/Auth/LoginScreen";
import { RootNavigatorTabs } from "./RootNavigatorTabs";
import SignupScreen from "../screens/Auth/SignupScreen";
import { AuthContext } from "../../context/AuthContext";
import { LoadingScreen } from "../components/layout/LoadingScreen";

const Stack = createNativeStackNavigator();

export const RootNavigator = () => {
  const { user } = useContext(AuthContext);

  return (
    <Stack.Navigator
      screenOptions={{ headerShown: false, gestureEnabled: false }}
    >
      {user ? (
        <Stack.Screen name="MainTabs" component={RootNavigatorTabs} />
      ) : (
        <>
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="SignupScreen" component={SignupScreen} />
          <Stack.Screen name="MainTabs" component={RootNavigatorTabs} />
        </>
      )}
    </Stack.Navigator>
  );
};
