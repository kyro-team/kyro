import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  ImageBackground,
  TextInput,
} from "react-native";
import { ScreenContainer } from "../../components/layout/ScreenContainer";
import { colors, spacing, textStyles } from "../../theme";
import { LinearGradient } from "expo-linear-gradient";

export default function LoginScreen({ navigation }: { navigation: any }) {
  const handleGoogleSignIn = () => {
    // TODO: Add real Google Auth
    navigation.replace("MainTabs");
  };

  return (
    <ScreenContainer
      backgroundColor="transparent"
      padding={false}
      useSafeArea={false}
    >
      <ImageBackground
        source={require("../../../assets/paper-texture.jpg")}
        style={styles.backgroundImage}
        resizeMode="cover"
      >
        {/* Gradient overlay */}
        <LinearGradient
          colors={[
            "rgba(255, 251, 238, 0)",
            "rgba(12, 128, 152, 0.18)",
            "rgba(0, 255, 115, 0.28)",
          ]}
          style={StyleSheet.absoluteFill}
        />

        <View style={styles.content}>
          {/* HEADER */}
          <View style={styles.header}>
            <Text style={styles.title}>Welcome to Kyro</Text>
            <Text style={styles.subtitle}>Your daily reflection companion</Text>
          </View>

          {/* AUTH CARD */}
          <View style={styles.authCard}>
            {/* EMAIL INPUT */}
            <Text style={styles.inputLabel}>Email</Text>
            <View style={styles.inputWrapper}>
              <TextInput
                placeholder="you@example.com"
                placeholderTextColor="rgba(0,0,0,0.4)"
                keyboardType="email-address"
                autoCapitalize="none"
                style={styles.input}
              />
            </View>

            {/* PASSWORD INPUT */}
            <Text style={styles.inputLabel}>Password</Text>
            <View style={styles.inputWrapper}>
              <TextInput
                placeholder="••••••••"
                placeholderTextColor="rgba(0,0,0,0.4)"
                secureTextEntry
                style={styles.input}
              />
            </View>

            {/* SIGN IN BUTTON */}
            <TouchableOpacity style={styles.loginButton} activeOpacity={0.85}>
              <Text style={styles.loginButtonText}>Sign In</Text>
            </TouchableOpacity>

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
              <Image
                source={{
                  uri: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Google_%22G%22_Logo.svg/512px-Google_%22G%22_Logo.svg.png",
                }}
                style={styles.googleLogo}
              />
              <Text style={styles.authButtonPrimaryText}>
                Sign in with Google
              </Text>
            </TouchableOpacity>
          </View>

          {/* FOOTER */}
          <Text style={styles.footerText}>
            By continuing you agree to Kyro's{" "}
            <Text style={styles.link}>Terms</Text> &{" "}
            <Text style={styles.link}>Privacy Policy</Text>.
          </Text>
        </View>
      </ImageBackground>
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
    paddingHorizontal: spacing.xl,
  },

  header: {
    alignItems: "center",
    marginBottom: spacing.xxl,
  },

  title: {
    ...textStyles.heading1,
    color: colors.textPrimary,
    textAlign: "center",
    marginBottom: spacing.sm,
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
    padding: spacing.xxl,
    borderRadius: spacing.lg,
    borderWidth: 1,
    borderColor: colors.borderLight,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
    marginBottom: spacing.xxl,
  },

  inputLabel: {
    ...textStyles.body,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
    marginTop: spacing.md,
  },

  inputWrapper: {
    backgroundColor: colors.paperLight,
    borderWidth: 1,
    borderColor: colors.borderLight,
    borderRadius: spacing.md,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.sm,
  },

  input: {
    ...textStyles.body,
    color: colors.textPrimary,
    paddingVertical: spacing.md,
  },

  loginButton: {
    backgroundColor: colors.accentTeal,
    paddingVertical: spacing.md,
    borderRadius: spacing.md,
    marginTop: spacing.md,
    alignItems: "center",
  },

  loginButtonText: {
    ...textStyles.body,
    color: colors.paperLight,
    fontWeight: "600",
  },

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
    opacity: 0.6,
    marginHorizontal: spacing.md,
  },

  authButtonPrimary: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.paperLight,
    paddingVertical: spacing.md,
    borderRadius: spacing.md,
    borderWidth: 1,
    borderColor: colors.borderLight,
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
    color: colors.textPrimary,
    opacity: 0.7,
    textAlign: "center",
    paddingHorizontal: spacing.lg,
  },

  link: {
    textDecorationLine: "underline",
    color: colors.accentTeal,
  },
});
