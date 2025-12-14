import React, { useContext } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { BackButton } from "../../components/chat/BackButton";
import { FadeInView } from "../../components/animated/FadeInView";
import { ParallaxBackground } from "../../components/animated/ParallaxBackground";
import { colors, spacing, FONT_FAMILIES } from "../../theme";
import { clearSession } from "../../utils/storage";
import { saveReflectionSession } from "../../services/gemini";
import { AuthContext } from "../../../context/AuthContext";

interface ChatSaveScreenProps {
  navigation: any;
  route: any;
}

const ChatSaveScreen: React.FC<ChatSaveScreenProps> = ({
  navigation,
  route,
}) => {
  const reflections = route.params?.reflections || [];
  const reflectionItems = route.params?.reflectionItems || [];
  const transcript = route.params?.transcript || "";
  console.log("transcript", transcript);
  const { user } = useContext(AuthContext);

  const userId = user?.id;

  const handleDelete = async () => {
    console.log("Delete reflection");
    // Clear the session storage
    await clearSession();
    navigation.navigate("ChatConfirmation", { action: "deleted" });
  };

  const handleStore = async () => {
    console.log("Store reflection");

    try {
      if (!userId) {
        Alert.alert("Not signed in", "Please sign in to save your reflection.");
        return;
      }
      if (reflectionItems.length === 0) {
        Alert.alert("Nothing to save", "No reflection items were generated.");
        return;
      }
      await saveReflectionSession({
        userId,
        notes: transcript,
        items: reflectionItems,
      });

      navigation.navigate("ChatConfirmation", {
        action: "saved",
        reflections,
        reflectionItems,
        transcript,
      });
    } catch (err) {
      console.error("Failed to save reflection session:", err);

      Alert.alert(
        "Save failed",
        "We couldn’t save your reflection. Please try again."
      );
    }
  };

  const handleBack = () => {
    navigation.goBack();
  };

  return (
    <ParallaxBackground
      source={require("../../../assets/chat_loading_background.png")}
      style={styles.background}
      resizeMode="cover"
    >
      <BackButton onPress={handleBack} />
      <SafeAreaView style={styles.container} edges={["top"]}>
        <View style={styles.content}>
          <FadeInView delay={50}>
            <Text style={styles.title}>
              Amazing! Insights{"\n"}and patterns have{"\n"}been saved.
            </Text>
          </FadeInView>

          <FadeInView delay={100} style={styles.segmentedButtonContainer}>
            <TouchableOpacity
              style={styles.leftSegment}
              onPress={handleDelete}
              activeOpacity={0.7}
            >
              <Text style={styles.leftSegmentText}>
                Delete this{"\n"}reflection
              </Text>
            </TouchableOpacity>

            <View style={styles.segmentDivider} />

            <TouchableOpacity
              style={styles.rightSegment}
              onPress={handleStore}
              activeOpacity={0.7}
            >
              <Text style={styles.rightSegmentText}>
                Store this{"\n"}reflection
              </Text>
            </TouchableOpacity>
          </FadeInView>

          <FadeInView delay={150}>
            <Text style={styles.privacyText}>
              Remember: Kyro NEVER shares or sells{"\n"}your data! Read more
              about our{"\n"}
              <Text style={styles.privacyLink}>privacy rules here</Text>.
            </Text>
          </FadeInView>
        </View>
      </SafeAreaView>
    </ParallaxBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xxxl * 2.5,
  },
  title: {
    fontSize: 38,
    fontWeight: "700",
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: "#3B2418",
    lineHeight: 41,
    textAlign: "center",
    marginBottom: spacing.xxxl,
    maxWidth: "85%",
  },
  segmentedButtonContainer: {
    flexDirection: "row",
    height: 56,
    borderRadius: 38,
    borderWidth: 2,
    borderColor: "#F5F0E6",
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    marginBottom: spacing.lg,
  },
  leftSegment: {
    flex: 1,
    backgroundColor: "#EAE3D2",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: spacing.md,
  },
  leftSegmentText: {
    fontSize: 14,
    fontWeight: "500",
    fontFamily: FONT_FAMILIES.dmSansMedium,
    color: "#3B2418",
    textAlign: "center",
    lineHeight: 18,
  },
  segmentDivider: {
    width: 1,
    backgroundColor: "#F5F0E6",
    opacity: 0.5,
  },
  rightSegment: {
    flex: 1.1,
    backgroundColor: "#157B7B",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: spacing.md,
  },
  rightSegmentText: {
    fontSize: 14,
    fontWeight: "500",
    fontFamily: FONT_FAMILIES.dmSansMedium,
    color: "#FFFFFF",
    textAlign: "center",
    lineHeight: 18,
  },
  privacyText: {
    fontSize: 12,
    fontWeight: "400",
    fontFamily: FONT_FAMILIES.dmSansRegular,
    fontStyle: "italic",
    color: "#F5F0E6",
    textAlign: "center",
    lineHeight: 16,
    maxWidth: "90%",
  },
  privacyLink: {
    textDecorationLine: "underline",
  },
});

export default ChatSaveScreen;
