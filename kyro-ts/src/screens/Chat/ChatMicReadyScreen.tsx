import React from "react";
import { VoiceControls } from "../../components/chat/VoiceControls";
import { VoiceScreen } from "../../components/chat/VoiceScreen";

const ChatMicReadyScreen: React.FC<{ navigation: any }> = ({ navigation }) => (
  <VoiceScreen title={"Whenever\nyou're ready"} onBack={() => navigation.goBack()}>
    <VoiceControls
      micIcon="mic"
      micLabel="Tap to talk"
      onMic={() => navigation.navigate("ChatListening")}
      onType={() => navigation.navigate("InputSwitching", { mode: "chat" })}
    />
  </VoiceScreen>
);

export default ChatMicReadyScreen;
