import React, { useContext, useEffect, useState } from "react";
import {
  StyleSheet,
  ScrollView,
  ImageBackground,
  View,
  Text,
  Button,
  Alert,
} from "react-native";
import { ScreenContainer } from "../components/layout/ScreenContainer";
import { supabase } from "../lib/supabase";
import { colors, FONT_FAMILIES, spacing, textStyles } from "../theme";
import { AuthContext } from "../../context/AuthContext";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

type RootStackParamList = {
  Login: undefined;
  SignupScreen: undefined;
  MainTabs: undefined;
  // add other screens here
};

type ProfileScreenProp = NativeStackNavigationProp<
  RootStackParamList,
  "MainTabs"
>;

interface ProfileScreenProps {
  navigation: ProfileScreenProp;
}

const ProfileScreen: React.FC<ProfileScreenProps> = ({ navigation }) => {
  const { user, loading, signOut } = useContext(AuthContext);
  const [firstName, setFirstName] = useState<string | null>(null);
  const [recentSummaries, setRecentSummaries] = useState<
    { reflectionId: string; title: string; createdAt: string }[]
  >([]);

  // Fetch first name from profile
  useEffect(() => {
    if (!user) return;

    const fetchProfile = async () => {
      const { data, error } = await supabase
        .from("profiles")
        .select("first_name")
        .eq("id", user.id)
        .single();

      if (!error && data) {
        setFirstName(data.first_name);
      }
    };

    fetchProfile();
  }, [user]);

  // Fetch recent reflection summary titles (ordered by reflection timestamp)
  useEffect(() => {
    if (!user) return;

    const fetchRecentSummaries = async () => {
      const { data, error } = await supabase
        .from("reflections")
        .select("id, notes, created_at")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(5);

      if (error) {
        console.error("Error fetching reflections:", error);
        return;
      }

      if (!data) return;

      const summaries = data.map((reflection) => {
        // Use first line or first 80 chars as a title
        const raw = reflection.notes ?? "";
        const firstLine = raw.split("\n")[0];

        return {
          reflectionId: reflection.id,
          title:
            firstLine.length > 80
              ? firstLine.slice(0, 80) + "…"
              : firstLine || "Untitled reflection",
          createdAt: reflection.created_at,
        };
      });

      setRecentSummaries(summaries);
    };

    fetchRecentSummaries();
  }, [user]);

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      { text: "Logout", style: "destructive", onPress: signOut },
    ]);
    navigation.reset({
      index: 0,
      routes: [{ name: "Login" }],
    });
  };

  if (loading) {
    return (
      <ScreenContainer backgroundColor="transparent">
        <Text>Loading profile...</Text>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer
      backgroundColor="transparent"
      useSafeArea={false}
      padding={false}
    >
      <ImageBackground
        source={require("../../assets/paper-texture.jpg")}
        style={styles.backgroundImage}
        resizeMode="cover"
      >
        <ScrollView contentContainerStyle={styles.scrollView}>
          <View style={{ paddingHorizontal: 18 }}>
            {firstName && <Text style={styles.title}>Hello {firstName},</Text>}
            {user?.email && (
              <Text style={styles.body}>Email: {user.email}</Text>
            )}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Recent Reflections</Text>

              {recentSummaries.length === 0 && (
                <Text style={styles.body}>No reflection summaries yet.</Text>
              )}

              {recentSummaries.map((item) => (
                <View key={item.reflectionId} style={styles.reflectionCard}>
                  <Text style={styles.reflectionTitle}>{item.title}</Text>
                  <Text style={styles.reflectionDate}>
                    {new Date(item.createdAt).toLocaleDateString()}
                  </Text>
                </View>
              ))}
            </View>
            <View style={styles.buttonContainer}>
              <Text style={styles.logoutButton} onPress={handleLogout}>
                Logout
              </Text>
            </View>
          </View>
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
    flexGrow: 1,
    paddingTop: 80,
  },
  title: {
    fontSize: 40,
    fontFamily: "DMSans_900Black",
    color: "#3D2817",
    textAlign: "left",
    marginTop: spacing.lg,
    marginHorizontal: 10,
  },
  body: {
    ...textStyles.body,
    marginBottom: spacing.lg,
    paddingLeft: 10,
  },
  buttonContainer: {
    marginTop: 40,
    paddingHorizontal: 10,
  },
  section: {
    marginTop: spacing.xl,
    paddingHorizontal: 10,
  },

  sectionTitle: {
    fontSize: 22,
    fontFamily: "DMSans_700Bold",
    color: "#3D2817",
    marginBottom: spacing.sm,
  },

  summaryRow: {
    marginBottom: spacing.sm,
  },

  summaryTitle: {
    ...textStyles.body,
    paddingLeft: 6,
    color: "#4A3424",
  },

  summaryDate: {
    fontSize: 12,
    color: "#7A6A5A",
    paddingLeft: 14,
  },
  logoutButton: {
    textAlign: "center",
    backgroundColor: "#D32F2F",
    fontFamily: FONT_FAMILIES.dmSansBold,
    fontSize: 16,
    paddingVertical: spacing.md,
    borderRadius: 100,
    position: "relative",
    opacity: 0.8,
  },
  reflectionCard: {
    backgroundColor: colors.paperLight,
    borderRadius: 16,
    padding: spacing.md,
    marginBottom: spacing.sm,
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
    opacity: 0.75,
  },

  reflectionTitle: {
    fontSize: 16,
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: "#250F02",
    marginBottom: spacing.xs,
  },

  reflectionDate: {
    fontSize: 12,
    fontFamily: FONT_FAMILIES.dmSansRegular,
    color: colors.textSecondary,
  },
});

export default ProfileScreen;
