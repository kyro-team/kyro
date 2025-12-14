import React, { useContext, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ImageBackground,
} from "react-native";
import { ScreenContainer } from "../../components/layout/ScreenContainer";
import { colors, spacing, textStyles } from "../../theme";
import { LinearGradient } from "expo-linear-gradient";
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
      <ImageBackground
        source={require("../../../assets/paper-texture.jpg")}
        style={{ flex: 1, width: "100%" }}
        resizeMode="cover"
      >
        <LinearGradient
          colors={["rgba(255,255,255,0)", "rgba(12,128,152,0.15)"]}
          style={StyleSheet.absoluteFill}
        />

        <ScrollView
          contentContainerStyle={{
            flexGrow: 1,
            justifyContent: "center",
            padding: spacing.xl,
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
            {error && <Text style={styles.error}>{error}</Text>}
            {success && <Text style={styles.success}>{success}</Text>}
            <Text style={styles.label}>Full Name</Text>
            <TextInput
              style={styles.input}
              placeholder="John Doe"
              value={firstName}
              onChangeText={setFirstName}
              editable={!loading}
            />

            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              placeholder="you@example.com"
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
              secureTextEntry
              value={password}
              onChangeText={setPassword}
              editable={!loading}
            />

            <Text style={styles.label}>Confirm Password</Text>
            <TextInput
              style={styles.input}
              placeholder="••••••••"
              secureTextEntry
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              editable={!loading}
            />

            <TouchableOpacity
              style={[styles.button, loading && { opacity: 0.7 }]}
              onPress={handleSignUp}
              disabled={loading}
            >
              <Text style={styles.buttonText}>
                {loading ? "Creating Account..." : "Sign Up"}
              </Text>
            </TouchableOpacity>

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
      </ImageBackground>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1 },
  container: { padding: spacing.xl, alignItems: "center" },
  title: {
    ...textStyles.heading1,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  header: {
    alignItems: "center",
    marginBottom: spacing.xxl,
  },
  subtitle: {
    ...textStyles.heading3,
    color: colors.accentTeal,
    opacity: 0.9,
    textAlign: "center",
  },
  authCard: {
    width: "100%",
    backgroundColor: colors.paperLight,
    padding: spacing.xl,
    borderRadius: spacing.md,
    borderWidth: 1,
    borderColor: colors.borderLight,
    marginBottom: spacing.xl,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    opacity: 0.7,
  },
  label: {
    ...textStyles.body,
    marginBottom: spacing.xs,
    marginTop: spacing.sm,
  },
  input: {
    backgroundColor: colors.paperLight,
    borderWidth: 1,
    borderColor: colors.borderLight,
    borderRadius: spacing.sm,
    padding: spacing.sm,
    marginBottom: spacing.md,
  },
  button: {
    backgroundColor: colors.accentTeal,
    padding: spacing.md,
    borderRadius: spacing.sm,
    alignItems: "center",
    marginTop: spacing.sm,
  },
  buttonText: {
    ...textStyles.body,
    color: colors.paperLight,
    fontWeight: "600",
  },
  secondaryButton: { marginTop: spacing.sm, alignItems: "center" },
  secondaryButtonText: {
    ...textStyles.body,
    color: colors.textPrimary,
    textDecorationLine: "underline",
  },
  footerText: {
    ...textStyles.body,
    color: colors.textPrimary,
    opacity: 0.7,
    textAlign: "center",
    paddingHorizontal: spacing.lg,
  },
  link: { textDecorationLine: "underline", color: colors.accentTeal },
  error: { color: "#ff4d4f", marginBottom: spacing.sm },
  success: { color: colors.accentTeal, marginBottom: spacing.sm },
});
