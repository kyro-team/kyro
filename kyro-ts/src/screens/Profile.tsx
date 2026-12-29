import React, { useContext, useEffect, useState } from "react";
import {
  StyleSheet,
  ScrollView,
  View,
  Text,
  Alert,
} from "react-native";
import { ScreenContainer } from "../components/layout/ScreenContainer";
import { PrimaryButton } from "../components/chat/PrimaryButton";
import { Grain, PaperBackground } from "../components/layout/PaperBackground";
import { supabase } from "../lib/supabase";
import { colors, FONT_FAMILIES, spacing, textStyles, UI } from "../theme";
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
    Alert.alert("Log out", "Are you sure you want to log out?", [
      { text: "Cancel", style: "cancel" },
      { text: "Log out", style: "destructive", onPress: signOut },
    ]);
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
      <PaperBackground>
        <ScrollView contentContainerStyle={styles.scrollView}>
          <View style={{ paddingHorizontal: spacing.lg }}>
            <Text style={styles.title}>{firstName ? `Hello ${firstName},` : "Your profile"}</Text>
            {user?.email && (
              <Text style={styles.body}>{user.email}</Text>
            )}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Recent Reflections</Text>

              {recentSummaries.length === 0 && (
                <Text style={styles.body}>No reflection summaries yet.</Text>
              )}

              {recentSummaries.map((item) => (
                <View key={item.reflectionId} style={styles.reflectionCard}>
                  <Grain radius={24} />
                  <Text style={styles.reflectionTitle}>{item.title}</Text>
                  <Text style={styles.reflectionDate}>
                    {new Date(item.createdAt).toLocaleDateString("en-US", {
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </Text>
                </View>
              ))}
            </View>
            <View style={styles.buttonContainer}>
              <PrimaryButton label="Log out" variant="secondary" onPress={handleLogout} />
            </View>
          </View>
        </ScrollView>
      </PaperBackground>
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
    paddingTop: 75, // lines the title up with the Plan pages
    paddingBottom: spacing.xl,
  },
  title: {
    ...UI.screenTitle,
    textAlign: "left",
  },
  body: {
    ...textStyles.body,
    marginBottom: spacing.lg,
  },
  buttonContainer: {
    marginTop: 40,
  },
  section: {
    marginTop: spacing.xl,
  },

  sectionTitle: {
    ...UI.sectionTitle,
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
  reflectionCard: {
    ...UI.card,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },

  reflectionTitle: {
    fontSize: 16,
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },

  reflectionDate: {
    fontSize: 12,
    fontFamily: FONT_FAMILIES.dmSansRegular,
    color: colors.textSecondary,
  },
});

export default ProfileScreen;
