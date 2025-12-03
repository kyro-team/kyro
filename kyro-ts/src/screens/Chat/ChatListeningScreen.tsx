import React, { useState, useRef, useEffect } from "react";
import { View, Text, StyleSheet, ImageBackground, ActivityIndicator } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { SvgXml } from "react-native-svg";
import { Audio } from "expo-av";
import * as FileSystem from "expo-file-system";

import { BackButton } from "../../components/chat/BackButton";
import { CircularActionButton } from "../../components/chat/CircularActionButton";
import { colors, spacing, FONT_FAMILIES } from "../../theme";

import { transcribeAudio, generateReflections } from "../../services/gemini";
import { loadSession, saveSession, type Message, type ChatSession } from "../../utils/storage";

// FIXED SVG placeholder (avoids crash)
const facesSvg = `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#FDFADB"/></svg>`;

interface Props {
  navigation: any;
}

const ChatListeningScreen: React.FC<Props> = ({ navigation }) => {
  const [isPaused, setIsPaused] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const recorderRef = useRef<Audio.Recording | null>(null);

  useEffect(() => {
    startRecording();
    return () => stopRecordingSilently();
  }, []);

  /** ------------------------------
   * Start Recording (iOS fix)
   * ------------------------------ */
  const startRecording = async () => {
    try {
      const perm = await Audio.requestPermissionsAsync();
      if (!perm.granted) {
        console.error("Microphone permission denied");
        return;
      }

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

  /** --------------------------------------------------
   * DONE → stop recording → transcribe → reflections
   * -------------------------------------------------- */
  const handleDone = async () => {
    if (!recorderRef.current || isTranscribing) return;

    setIsTranscribing(true);

    try {
      await recorderRef.current.stopAndUnloadAsync();
      const uri = recorderRef.current.getURI();
      recorderRef.current = null;

      if (!uri) {
        console.warn("No audio URI");
        return;
      }

      // 1. Transcribe audio → text
      const text = await transcribeAudio(uri);
      const cleaned = text.trim();

      // 2. Load existing session
      const session = await loadSession();
      const previous = session?.messages ?? [];

      // 3. Append new user message
      const newMsg: Message = {
        id: Date.now().toString(),
        text: cleaned,
        isUser: true,
      };

      const updatedMessages = [...previous, newMsg];

      await saveSession({
        messages: updatedMessages,
        timestamp: Date.now(),
        mode: "text",
      });

      // 4. Extract all user messages → generate reflections
      const userMessages = updatedMessages
        .filter((m) => m.isUser)
        .map((m) => m.text);

      const reflections = await generateReflections(userMessages);

      // 5. Navigate to ChatThinking (NOT ChatText)
      navigation.navigate("ChatThinking", {
        reflections,
        userMessages,
      });

    } catch (err) {
      console.error("Transcription or processing failed:", err);

      navigation.navigate("ChatThinking", {
        reflections: [],
        userMessages: [],
      });

    } finally {
      setIsTranscribing(false);
    }
  };

  const handleBack = async () => {
    await stopRecordingSilently();
    navigation.goBack();
  };

  const handleTypeInstead = () => {
    navigation.navigate("InputSwitching", { mode: "chat" });
  };

  return (
    <ImageBackground
      source={require("../../../assets/chat_loading_background.png")}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.svgContainer}>
        <SvgXml xml={facesSvg} width="100%" height="100%" />
      </View>

      <BackButton onPress={handleBack} />

      <SafeAreaView style={styles.container} edges={["bottom"]}>
        <View style={styles.content}>
          <Text style={styles.title}>
            {isTranscribing
              ? "Transcribing..."
              : isPaused
              ? "Paused..."
              : "Listening..."}
          </Text>

          {isTranscribing && (
            <View style={styles.transcribingContainer}>
              <ActivityIndicator size="large" color={colors.textPrimary} />
            </View>
          )}

          <View style={styles.actionsContainer}>
            <CircularActionButton icon="chatbubbles" onPress={handleTypeInstead} />

            <CircularActionButton
              icon={isPaused ? "play" : "pause"}
              onPress={handlePause}
              variant="primary"
              size={100}
            />

            <CircularActionButton icon="checkmark" onPress={handleDone} />
          </View>
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: { flex: 1 },
  svgContainer: {
    position: "absolute",
    top: 0, left: 0, right: 0, bottom: 0,
  },
  container: { flex: 1 },
  content: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    justifyContent: "flex-end",
    paddingBottom: spacing.xl,
    gap: spacing.xl,
  },
  title: {
    fontSize: 42,
    fontWeight: "700",
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: colors.textPrimary,
    lineHeight: 50,
  },
  transcribingContainer: {
    marginTop: spacing.lg,
    alignItems: "center",
    marginBottom: spacing.md,
  },
  actionsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: spacing.md,
    marginBottom: spacing.md,
  },
});

export default ChatListeningScreen;
