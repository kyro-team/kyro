import React, { useContext, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { ScreenContainer } from "../../components/layout/ScreenContainer";
import { PrimaryButton } from "../../components/chat/PrimaryButton";
import { Grain, PaperBackground } from "../../components/layout/PaperBackground";
import { colors, spacing, textStyles, FONT_FAMILIES, UI } from "../../theme";
import { supabase } from "../../lib/supabase";
import { AuthContext } from "../../../context/AuthContext";

export default function SignupScreen({ navigation }: { navigation: any }) {
  const { setUser } = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [firstName, setFirstName] = useState("");

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const validateInputs = () => {
    if (!email) return "Please enter your email.";
    if (!emailRegex.test(email)) return "Please enter a valid email address.";
    if (!password) return "Please enter a password.";
    if (password.length < 6) return "Password must be at least 6 characters.";
    if (password !== confirmPassword) return "Passwords do not match.";
    return null;
  };

  const handleSignUp = async () => {
    setError(null);
    setSuccess(null);

    const validationError = validateInputs();
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { first_name: firstName },
        },
      });

      if (error) setError(error.message);
      else if (data?.user && !data?.session) {
        setSuccess("Check your email to confirm your account.");
        setEmail("");
        setPassword("");
        setConfirmPassword("");
      } else if (data?.session) {
        navigation.replace("MainTabs");
      }
    } catch (err: any) {
      setError(err?.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenContainer
      backgroundColor="transparent"
      padding={false}
      useSafeArea={false}
    >
      <PaperBackground variant="reflect">

        <ScrollView
          contentContainerStyle={{
            flexGrow: 1,
            justifyContent: "center",
            padding: spacing.lg,
          }}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.header}>
            <Text style={styles.title}>Create an Account</Text>
            <Text style={styles.subtitle}>
              Start your journey towards mindful living.
            </Text>
          </View>

          <View style={styles.authCard}>
            <Grain radius={24} />
            {error && <Text style={styles.error}>{error}</Text>}
            {success && <Text style={styles.success}>{success}</Text>}
            <Text style={styles.label}>Full Name</Text>
            <TextInput
              style={styles.input}
              placeholder="Your name"
              placeholderTextColor="#5F5442"
              value={firstName}
              onChangeText={setFirstName}
              editable={!loading}
            />

            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              placeholder="you@example.com"
              placeholderTextColor="#5F5442"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
              editable={!loading}
            />

            <Text style={styles.label}>Password</Text>
            <TextInput
              style={styles.input}
              placeholder="••••••••"
              placeholderTextColor="#5F5442"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
              editable={!loading}
            />

            <Text style={styles.label}>Confirm Password</Text>
            <TextInput
              style={styles.input}
              placeholder="••••••••"
              placeholderTextColor="#5F5442"
              secureTextEntry
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              editable={!loading}
            />

            <PrimaryButton
              label={loading ? "Creating account..." : "Sign up"}
              onPress={handleSignUp}
              disabled={loading}
              style={styles.button}
            />

            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={() => navigation.replace("Login")}
            >
              <Text style={styles.secondaryButtonText}>Back to Sign In</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.footerText}>
            By creating an account you agree to Kyro's{" "}
            <Text style={styles.link}>Terms</Text> &{" "}
            <Text style={styles.link}>Privacy Policy</Text>.
          </Text>
        </ScrollView>
      </PaperBackground>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1 },
  container: { padding: spacing.xl, alignItems: "center" },
  title: {
    ...UI.screenTitle,
    marginBottom: spacing.sm,
  },
  header: {
    alignSelf: "stretch",
    marginBottom: spacing.lg,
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
  label: {
    ...textStyles.body,
    marginBottom: spacing.xs,
    marginTop: spacing.sm,
  },
  input: {
    backgroundColor: "#EFEBD6",
    borderRadius: 14,
    padding: spacing.md,
    marginBottom: spacing.sm,
    fontSize: 16,
    fontFamily: FONT_FAMILIES.dmSansRegular,
    color: colors.textPrimary,
  },
  button: { marginTop: spacing.md },
  secondaryButton: { marginTop: spacing.sm, alignItems: "center" },
  secondaryButtonText: {
    ...textStyles.body,
    color: colors.textPrimary,
    textDecorationLine: "underline",
  },
  footerText: {
    ...textStyles.body,
    color: colors.textOnDark,
    textAlign: "center",
    paddingHorizontal: spacing.lg,
  },
  link: { textDecorationLine: "underline", fontFamily: FONT_FAMILIES.dmSansBold },
  error: { color: colors.error, fontFamily: FONT_FAMILIES.dmSansBold, marginBottom: spacing.sm },
  success: { color: colors.accentTeal, marginBottom: spacing.sm },
});
