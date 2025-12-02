import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ImageBackground,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { BackButton } from "../../components/chat/BackButton";
import { ChatBubble } from "../../components/chat/ChatBubble";
import { colors, spacing, FONT_FAMILIES } from "../../theme";

interface ChatReflectionScreenProps {
  navigation: any;
  route: any;
}

const ChatReflectionScreen: React.FC<ChatReflectionScreenProps> = ({
  navigation,
  route,
}) => {
  const reflections = route.params?.reflections || [
    "You shared meaningful thoughts about your day.",
    "You took time to reflect on your experiences.",
    "You expressed important feelings and observations.",
  ];
  const userMessages = route.params?.userMessages || [];

  const handleYes = () => {
    // Add more reflections
    console.log("Yes, add more");
  };

  const handleNo = () => {
    navigation.navigate("ChatSave", {
      reflections,
      userMessages,
    });
  };

  const handleBack = () => {
    // Navigate back to ChatText instead of using goBack()
    // because ChatThinking auto-navigates and might not be in the stack
    navigation.navigate("ChatText");
  };

  return (
    <ImageBackground
      source={require("../../../assets/reflection_background.png")}
      style={styles.background}
      resizeMode="cover"
    >
      <BackButton onPress={handleBack} />
      <SafeAreaView style={styles.container} edges={["top"]}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.title}>You said...</Text>

          <View style={styles.reflectionsContainer}>
            {reflections.map((reflection: string, index: number) => (
              <ChatBubble key={index} style={styles.reflectionBubble}>
                <Text style={styles.reflectionText}>{reflection}</Text>
              </ChatBubble>
            ))}

            <ChatBubble style={styles.questionBubble}>
              <Text style={styles.questionText}>
                Anything else you want to talk about?
              </Text>
              <View style={styles.segmentedButtonContainer}>
                <TouchableOpacity
                  style={styles.leftSegment}
                  onPress={handleYes}
                  activeOpacity={0.7}
                >
                  <Text style={styles.leftSegmentText}>Yes!</Text>
                </TouchableOpacity>

                <View style={styles.segmentDivider} />

                <TouchableOpacity
                  style={styles.rightSegment}
                  onPress={handleNo}
                  activeOpacity={0.7}
                >
                  <Text style={styles.rightSegmentText}>No, that's all.</Text>
                </TouchableOpacity>
              </View>
            </ChatBubble>
          </View>
        </ScrollView>
      </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    paddingBottom: 140,
  },
  title: {
    fontSize: 42,
    fontWeight: "700",
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: colors.textPrimary,
    marginBottom: spacing.xl,
  },
  reflectionsContainer: {
    gap: spacing.md,
  },
  reflectionBubble: {
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.xl,
  },
  reflectionText: {
    fontSize: 16,
    fontWeight: "400",
    fontFamily: FONT_FAMILIES.dmSansRegular,
    color: colors.textPrimary,
    lineHeight: 24,
  },
  questionBubble: {
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.xl,
    gap: spacing.lg,
  },
  questionText: {
    fontSize: 18,
    fontWeight: "600",
    fontFamily: FONT_FAMILIES.dmSansSemiBold,
    color: colors.textPrimary,
    lineHeight: 26,
  },
  segmentedButtonContainer: {
    flexDirection: 'row',
    height: 56,
    borderRadius: 38,
    borderWidth: 2,
    borderColor: '#F5F0E6',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  leftSegment: {
    flex: 1,
    backgroundColor: '#B8AC95',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
  },
  leftSegmentText: {
    fontSize: 14,
    fontWeight: '500',
    fontFamily: FONT_FAMILIES.dmSansMedium,
    color: '#3B2418',
    textAlign: 'center',
    lineHeight: 18,
  },
  segmentDivider: {
    width: 1,
    backgroundColor: '#F5F0E6',
    opacity: 0.5,
  },
  rightSegment: {
    flex: 1.1,
    backgroundColor: '#157B7B',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
  },
  rightSegmentText: {
    fontSize: 14,
    fontWeight: '500',
    fontFamily: FONT_FAMILIES.dmSansMedium,
    color: '#FFFFFF',
    textAlign: 'center',
    lineHeight: 18,
  },
});

export default ChatReflectionScreen;
