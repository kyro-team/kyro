import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { RootNavigator } from "./src/navigation/RootNavigator";
import { LoadingScreen } from "./src/components/layout/LoadingScreen";
import {
  useFonts,
  DMSans_400Regular,
  DMSans_500Medium,
  DMSans_600SemiBold,
  DMSans_700Bold,
  DMSans_900Black,
} from "@expo-google-fonts/dm-sans";
import * as SplashScreen from "expo-splash-screen";
import { AuthProvider } from "./context/AuthContext";

// Keep the splash screen visible while we fetch resources
SplashScreen.preventAutoHideAsync();

/**
 * Kyro App - Main entry point
 * React Native app built with Expo and TypeScript
 */
export default function App() {
  const [fontsLoaded] = useFonts({
    DMSans_400Regular,
    DMSans_500Medium,
    DMSans_600SemiBold,
    DMSans_700Bold,
    DMSans_900Black,
  });

  const [isReady, setIsReady] = React.useState(false);

  React.useEffect(() => {
    async function prepare() {
      try {
        // Hide Expo splash screen immediately so our custom LoadingScreen shows
        console.log(
          "Loading screen: Hiding Expo splash, showing custom loading screen..."
        );
        await SplashScreen.hideAsync();

        // Show our custom loading screen for 4 seconds
        console.log("Loading screen: Showing for 4 seconds...");
        await new Promise((resolve) => setTimeout(resolve, 4000));
        console.log("Loading screen: Done waiting, ready to show app");
      } finally {
        setIsReady(true);
      }
    }

    if (fontsLoaded) {
      prepare();
    }
  }, [fontsLoaded]);

  console.log("App render - fontsLoaded:", fontsLoaded, "isReady:", isReady);

  if (!fontsLoaded || !isReady) {
    console.log("Loading screen: Showing LoadingScreen component");
    return <LoadingScreen showText={true} />;
  }

  return (
    <SafeAreaProvider>
      <AuthProvider>
        <NavigationContainer>
          <RootNavigator />
          <StatusBar style="light" />
        </NavigationContainer>
      </AuthProvider>
    </SafeAreaProvider>
  );
}
