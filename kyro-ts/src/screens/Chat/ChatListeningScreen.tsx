// screens/chat/ChatListeningScreen.tsx
import React, { useState, useRef, useEffect } from "react";
import { View, Text, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Audio } from "expo-av";

import { GradientBackground } from "../../components/chat/GradientBackground";
import { BackButton } from "../../components/chat/BackButton";
import { CircularActionButton } from "../../components/chat/CircularActionButton";
import { colors, spacing, FONT_FAMILIES } from "../../theme";

import { transcribeAudio } from "../../services/gemini";
import { loadSession, saveSession, type Message, type ChatSession } from "../../utils/storage";

interface ChatListeningScreenProps {
  navigation: any;
}

const ChatListeningScreen: React.FC<ChatListeningScreenProps> = ({ navigation }) => {
  const [isPaused, setIsPaused] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const recorderRef = useRef<Audio.Recording | null>(null);

  useEffect(() => {
    startRecording();
    return () => stopRecordingSilently();
  }, []);

  const startRecording = async () => {
    try {
      const perm = await Audio.requestPermissionsAsync();
      if (!perm.granted) return;

      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
      });

      const { recording } = await Audio.Recording.createAsync(
        Audio.RecordingOptionsPresets.HIGH_QUALITY
      );

      recorderRef.current = recording;
      setIsRecording(true);
      setIsPaused(false);
    } catch (err) {
      console.error("Failed to start recording:", err);
    }
  };

  const handlePause = async () => {
    const rec = recorderRef.current;
    if (!rec) return;

    if (isPaused) {
      await rec.startAsync();
      setIsPaused(false);
    } else {
      await rec.pauseAsync();
      setIsPaused(true);
    }
  };

  const stopRecordingSilently = async () => {
    try {
      await recorderRef.current?.stopAndUnloadAsync();
    } catch {}
    recorderRef.current = null;
  };

  const handleDone = async () => {
    if (!recorderRef.current) return;

    setIsTranscribing(true);
    try {
      await recorderRef.current.stopAndUnloadAsync();
      const uri = recorderRef.current.getURI();
      recorderRef.current = null;

      if (!uri) return navigation.navigate("ChatAnythingElse");

      const text = await transcribeAudio(uri);

      const session = await loadSession();
      const previous = session?.messages ?? [];

      const newMessage: Message = {
        id: Date.now().toString(),
        text: text.trim(),
        isUser: true,
      };

      const updatedMessages = [...previous, newMessage];

      await saveSession({
        messages: updatedMessages,
        timestamp: Date.now(),
        mode: "text",
      });

      navigation.navigate("ChatAnythingElse");
    } catch (err) {
      console.error("Transcription failed:", err);
      navigation.navigate("ChatAnythingElse");
    } finally {
      setIsTranscribing(false);
    }
  };

  const handleBack = async () => {
    await stopRecordingSilently();
    navigation.goBack();
  };

  return (
    <GradientBackground>
      <BackButton onPress={handleBack} />

      <SafeAreaView style={styles.container} edges={["bottom"]}>
        <View style={styles.content}>
          {/* Title section */}
          <View style={styles.titleSection}>
            <Text style={styles.title}>
              {isTranscribing ? "Transcribing..." : isPaused ? "Paused..." : "Listening..."}
            </Text>
          </View>

          {/* Action buttons at bottom */}
          <View style={styles.actionsContainer}>
            <CircularActionButton
              icon="chatbubbles"
              onPress={() => navigation.navigate("InputSwitching", { mode: "chat" })}
            />

            <CircularActionButton
              icon={isPaused ? "play" : "pause"}
              variant="primary"
              size={100}
              onPress={handlePause}
            />

            <CircularActionButton
              icon="checkmark"
              onPress={handleDone}
            />
          </View>
        </View>
      </SafeAreaView>
    </GradientBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: "flex-end",
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xl,
  },
  titleSection: {
    marginBottom: spacing.xl,
    alignItems: "flex-start",
    paddingHorizontal: spacing.sm,
  },
  title: {
    fontSize: 42,
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: colors.textPrimary,
  },
  actionsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: spacing.md,
  },
});

export default ChatListeningScreen;