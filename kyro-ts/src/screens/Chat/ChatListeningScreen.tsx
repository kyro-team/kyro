// screens/chat/ChatListeningScreen.tsx
import React, { useState, useRef, useEffect } from "react";
import { Linking } from "react-native";
import { Audio } from "expo-av";

import { PrimaryButton } from "../../components/chat/PrimaryButton";
import { VoiceControls } from "../../components/chat/VoiceControls";
import { VoiceScreen } from "../../components/chat/VoiceScreen";
import { transcribeAudio } from "../../services/gemini";
import { loadSession, saveSession, type Message } from "../../utils/storage";
import { spacing } from "../../theme";

type Status = "starting" | "listening" | "paused" | "transcribing" | "blocked" | "failed";

const COPY: Record<Status, { title: string; message?: string }> = {
  starting: { title: "Getting ready..." },
  listening: { title: "I'm listening" },
  paused: { title: "Paused", message: "Take your time. Nothing is lost." },
  transcribing: { title: "Got it...", message: "Turning what you said into words." },
  blocked: {
    title: "Kyro can't\nhear you",
    message: "Microphone access is off. Turn it on in Settings, or type instead.",
  },
  failed: {
    title: "That didn't\ncome through",
    message: "Kyro couldn't make out that recording. Try again, or type instead.",
  },
};

const ChatListeningScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [status, setStatus] = useState<Status>("starting");
  const recorderRef = useRef<Audio.Recording | null>(null);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    startRecording();
    return () => {
      mountedRef.current = false;
      stopRecordingSilently();
    };
  }, []);

  const startRecording = async () => {
    setStatus("starting");
    try {
      const perm = await Audio.requestPermissionsAsync();
      if (!perm.granted) return setStatus("blocked");

      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
      });

      const { recording } = await Audio.Recording.createAsync(
        Audio.RecordingOptionsPresets.HIGH_QUALITY
      );

      recorderRef.current = recording;
      // Left the screen while the recorder was starting
      if (!mountedRef.current) return stopRecordingSilently();
      setStatus("listening");
    } catch (err) {
      console.error("Failed to start recording:", err);
      setStatus("failed");
    }
  };

  const handleMic = async () => {
    const rec = recorderRef.current;
    if (!rec) return startRecording();

    if (status === "paused") {
      await rec.startAsync();
      setStatus("listening");
    } else {
      await rec.pauseAsync();
      setStatus("paused");
    }
  };

  const stopRecordingSilently = async () => {
    const rec = recorderRef.current;
    recorderRef.current = null;
    try {
      await rec?.stopAndUnloadAsync();
    } catch {}
  };

  /** Stops recording and adds what was said to the session. False if nothing was heard. */
  const keepWhatWasSaid = async () => {
    const rec = recorderRef.current;
    if (!rec) return false;
    recorderRef.current = null;
    setStatus("transcribing");

    await rec.stopAndUnloadAsync();
    const uri = rec.getURI();
    const text = uri ? (await transcribeAudio(uri)).trim() : "";
    if (!text) return false;

    const session = await loadSession();
    const message: Message = { id: Date.now().toString(), text, isUser: true };
    await saveSession({
      messages: [...(session?.messages ?? []), message],
      timestamp: Date.now(),
      mode: "text",
    });
    return true;
  };

  const finish = async (next: () => void) => {
    try {
      if (await keepWhatWasSaid()) return next();
    } catch (err) {
      console.error("Transcription failed:", err);
    }
    setStatus("failed");
  };

  const goToTyping = () => navigation.replace("InputSwitching", { mode: "chat" });

  // Switching to typing keeps the speech so far instead of dropping it
  const handleType = () => (recorderRef.current ? finish(goToTyping) : goToTyping());

  const handleDone = () => finish(() => navigation.replace("ChatAnythingElse"));

  const recording = status === "listening" || status === "paused";

  return (
    <VoiceScreen
      title={COPY[status].title}
      message={COPY[status].message}
      mood={status === "listening" ? "listening" : status === "transcribing" ? "thinking" : "idle"}
      onBack={() => navigation.goBack()}
    >
      {status === "blocked" && (
        <PrimaryButton
          label="Open Settings"
          variant="secondary"
          onPress={() => Linking.openSettings()}
          style={{ marginBottom: spacing.xl }}
        />
      )}
      <VoiceControls
        micIcon={status === "listening" ? "pause" : status === "paused" ? "play" : "mic"}
        micLabel={status === "listening" ? "Pause" : status === "paused" ? "Resume" : "Try again"}
        onMic={handleMic}
        onType={handleType}
        onDone={recording ? handleDone : undefined}
        disabled={status === "starting" || status === "transcribing"}
      />
    </VoiceScreen>
  );
};

export default ChatListeningScreen;
