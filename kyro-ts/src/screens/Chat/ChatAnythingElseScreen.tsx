import React from "react";
import { VoiceControls } from "../../components/chat/VoiceControls";
import { VoiceScreen } from "../../components/chat/VoiceScreen";
import { loadSession } from "../../utils/storage";

const ChatAnythingElseScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const handleDone = async () => {
    const session = await loadSession();
    const userMessages = session?.messages?.filter((m) => m.isUser).map((m) => m.text) ?? [];
    navigation.navigate("ChatThinking", { userMessages });
  };

  return (
    <VoiceScreen
      title="Anything else?"
      message="Keep talking, or tap Done and Kyro will sum it up."
      onBack={() => navigation.goBack()}
    >
      <VoiceControls
        micIcon="mic"
        micLabel="Keep talking"
        onMic={() => navigation.navigate("ChatListening")}
        onType={() => navigation.navigate("InputSwitching", { mode: "chat" })}
        onDone={handleDone}
      />
    </VoiceScreen>
  );
};

export default ChatAnythingElseScreen;
