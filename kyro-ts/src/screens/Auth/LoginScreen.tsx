import React, { useContext, useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
} from "react-native";
import { ScreenContainer } from "../../components/layout/ScreenContainer";
import { PrimaryButton } from "../../components/chat/PrimaryButton";
import { Grain, PaperBackground } from "../../components/layout/PaperBackground";
import { colors, spacing, textStyles, FONT_FAMILIES, UI } from "../../theme";
import { Ionicons } from "@expo/vector-icons";
import { supabase } from "../../lib/supabase";
import { AuthContext } from "../../../context/AuthContext";
import type { User } from "@supabase/supabase-js";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

type RootStackParamList = {
  Login: undefined;
  SignupScreen: undefined;
  MainTabs: undefined;
  // add other screens here
};

type LoginScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "Login"
>;

interface LoginScreenProps {
  navigation: LoginScreenNavigationProp;
}

export default function LoginScreen({ navigation }: LoginScreenProps) {
  // navigation is now typed, not any
  const [loading, setLoading] = useState(false);
  const { user, setUser } = useContext(AuthContext);
  const [error, setError] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // inside LoginScreen

  useEffect(() => {
    if (user) {
      // if user is logged in, go to MainTabs
      navigation.navigate("MainTabs");
    }
  }, [user]);

  const handleGoogleSignIn = async () => {
    // TODO: Add real Google Auth
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: "yourapp://auth-callback" }, // configure deep linking
    });
    if (error) setError(error.message);
  };

  const handleEmailSignIn = async () => {
    setLoading(true);
    setError(null);

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    if (data?.session?.user) {
      setUser(data.session.user); // <-- this updates the context
      navigation.navigate("MainTabs");
    }
  };

  return (
    <ScreenContainer
      backgroundColor="transparent"
      padding={false}
      useSafeArea={false}
    >
      <PaperBackground variant="reflect">

        <View style={styles.content}>
          {/* HEADER */}
          <View style={styles.header}>
            <Text style={styles.title}>Welcome to Kyro</Text>
            <Text style={styles.subtitle}>Your daily reflection companion</Text>
          </View>

          {/* AUTH CARD */}

          <View style={styles.authCard}>
            <Grain radius={24} />
            {error && (
              <Text style={{ color: colors.error, fontFamily: FONT_FAMILIES.dmSansBold, marginBottom: spacing.sm }}>
                {error}
              </Text>
            )}
            {/* EMAIL INPUT */}
            <Text style={styles.inputLabel}>Email</Text>
            <View style={styles.inputWrapper}>
              <TextInput
                placeholder="you@example.com"
                placeholderTextColor="#5F5442"
                keyboardType="email-address"
                autoCapitalize="none"
                style={styles.input}
                value={email}
                onChangeText={setEmail}
              />
            </View>

            {/* PASSWORD INPUT */}
            <Text style={styles.inputLabel}>Password</Text>
            <View style={styles.inputWrapper}>
              <TextInput
                placeholder="••••••••"
                placeholderTextColor="#5F5442"
                secureTextEntry
                style={styles.input}
                value={password}
                onChangeText={setPassword}
              />
            </View>

            {/* SIGN IN BUTTON */}
            <PrimaryButton
              label={loading ? "Signing in..." : "Sign in"}
              onPress={handleEmailSignIn}
              disabled={loading}
              style={styles.loginButton}
            />

            {/* DIVIDER */}
            <View style={styles.dividerRow}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>OR</Text>
              <View style={styles.dividerLine} />
            </View>

            {/* GOOGLE SIGN-IN */}
            <TouchableOpacity
              style={styles.authButtonPrimary}
              onPress={handleGoogleSignIn}
              activeOpacity={0.85}
            >
              <Ionicons
                name="logo-google"
                size={20}
                color={colors.textPrimary}
                style={styles.googleLogo}
              />
              <Text style={styles.authButtonPrimaryText}>
                Sign in with Google
              </Text>
            </TouchableOpacity>
            {/* SIGN UP LINK */}
            <View style={{ marginTop: spacing.lg, alignItems: "center" }}>
              <Text style={styles.signupText}>
                Don’t have an account?{" "}
                <Text
                  style={styles.link}
                  onPress={() => navigation.navigate("SignupScreen")}
                >
                  Sign up
                </Text>
              </Text>
            </View>
          </View>

          {/* FOOTER */}
          <Text style={styles.footerText}>
            By continuing you agree to Kyro's{" "}
            <Text style={styles.link}>Terms</Text> &{" "}
            <Text style={styles.link}>Privacy Policy</Text>.
          </Text>
        </View>
      </PaperBackground>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    width: "100%",
    height: "100%",
  },

  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: spacing.lg,
  },

  header: {
    alignSelf: "stretch",
    marginBottom: spacing.lg,
  },

  title: {
    ...UI.screenTitle,
    marginBottom: spacing.sm,
  },

  subtitle: {
    fontSize: 17,
    lineHeight: 24,
    fontFamily: FONT_FAMILIES.dmSansMedium,
    color: colors.textPrimary,
  },

  authCard: {
    ...UI.card,
    width: "100%",
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },

  inputLabel: {
    ...textStyles.body,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
    marginTop: spacing.md,
  },

  inputWrapper: {
    backgroundColor: "#EFEBD6",
    borderRadius: 14,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.sm,
  },

  input: {
    fontSize: textStyles.body.fontSize,
    fontFamily: textStyles.body.fontFamily,
    lineHeight: textStyles.body.lineHeight,
    color: colors.textPrimary,
    paddingVertical: spacing.md,
  },

  loginButton: { marginTop: spacing.md },

  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: spacing.lg,
  },

  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.borderLight,
  },

  dividerText: {
    ...textStyles.body,
    color: colors.textPrimary,
    marginHorizontal: spacing.md,
  },

  authButtonPrimary: {
    ...UI.buttonSecondary,
    backgroundColor: colors.paperMid,
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: spacing.md,
    justifyContent: "center",
  },

  googleLogo: {
    width: 22,
    height: 22,
    marginRight: spacing.md,
  },

  authButtonPrimaryText: {
    ...textStyles.body,
    color: colors.textPrimary,
    fontWeight: "600",
  },

  footerText: {
    ...textStyles.body,
    color: colors.textOnDark,
    textAlign: "center",
    paddingHorizontal: spacing.lg,
  },

  link: {
    textDecorationLine: "underline",
    fontFamily: FONT_FAMILIES.dmSansBold,
  },
  signupText: {
    ...textStyles.body,
    color: colors.textPrimary,
  },
});
