import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { MessageBubble } from '../../components/chat/MessageBubble';
import { PrimaryButton } from '../../components/chat/PrimaryButton';
import { ChatInputBar } from '../../components/chat/ChatInputBar';
import { PaperBackground } from "../../components/layout/PaperBackground";
import { colors, spacing, FONT_FAMILIES, UI } from '../../theme';
import { sendMessage } from '../../services/gemini';
import {
  saveSession,
  loadSession,
  type Message,
  type ChatSession,
} from '../../utils/storage';


interface ChatTextScreenProps {
  navigation: any;
}

const ChatTextScreen: React.FC<ChatTextScreenProps> = ({ navigation }) => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Tell me about your day. What happened?',
      isUser: false,
    },
  ]);
  const [isLoadingAI, setIsLoadingAI] = useState(false);
  const scrollViewRef = useRef<ScrollView>(null);

  // Load saved session on mount
  useEffect(() => {
    loadSavedSession();
  }, []);

  const loadSavedSession = async () => {
    const session = await loadSession();
    if (session && session.mode === 'text' && session.messages.length > 0) {
      setMessages(session.messages);
    }
  };

  const saveCurrentSession = async (updatedMessages: Message[]) => {
    const session: ChatSession = {
      messages: updatedMessages,
      timestamp: Date.now(),
      mode: 'text',
    };
    await saveSession(session);
  };

  const handleSend = async () => {
    if (input.trim().length === 0 || isLoadingAI) return;

    const userText = input.trim();

    // Add user message
    const newMessage: Message = {
      id: Date.now().toString(),
      text: userText,
      isUser: true,
    };

    const updatedMessages = [...messages, newMessage];
    setMessages(updatedMessages);
    setInput('');
    setIsLoadingAI(true);

    // Save session with user message
    await saveCurrentSession(updatedMessages);

    try {
      // Get AI response from Gemini
      const aiResponse = await sendMessage(userText);

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: aiResponse,
        isUser: false,
      };

      const finalMessages = [...updatedMessages, aiMessage];
      setMessages(finalMessages);

      // Save session with AI response
      await saveCurrentSession(finalMessages);
    } catch (error) {
      console.error('Error getting AI response:', error);

      // Fallback message
      const fallbackMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: "I'm here to listen. Anything else you'd like to share?",
        isUser: false,
      };

      const finalMessages = [...updatedMessages, fallbackMessage];
      setMessages(finalMessages);

      await saveCurrentSession(finalMessages);
    } finally {
      setIsLoadingAI(false);
    }
  };

  const handleDoneReflecting = () => {
    const userMessages = messages
      .filter((msg) => msg.isUser)
      .map((msg) => msg.text);

    // ChatThinking generates the reflections and shows progress meanwhile
    navigation.navigate('ChatThinking', { userMessages });
  };

  const handleBack = () => {
    navigation.goBack();
  };

  const handleMicPress = () => {
    navigation.navigate('InputSwitching', { mode: 'speech' });
  };

  return (
    <PaperBackground variant="reflect">
      <SafeAreaView style={styles.container} edges={['top']}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.keyboardView}
          keyboardVerticalOffset={0}
        >
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity accessibilityRole="button" accessibilityLabel="Back" onPress={handleBack} style={styles.backButton}>
              <Ionicons name="arrow-back" size={28} color={colors.textPrimary} />
            </TouchableOpacity>
            <Text style={styles.title}>Let's chat...</Text>
            <TouchableOpacity accessibilityRole="button" accessibilityLabel="Speak instead" onPress={handleMicPress} style={styles.micButton}>
              <View style={styles.micIconContainer}>
                <Ionicons name="mic" size={24} color={colors.textPrimary} />
              </View>
            </TouchableOpacity>
          </View>

          {/* Messages */}
          <ScrollView
            ref={scrollViewRef}
            // The finish button and keyboard shrink the list, so keep the newest message in view
            onLayout={() => scrollViewRef.current?.scrollToEnd({ animated: false })}
            onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}
            style={styles.messagesContainer}
            contentContainerStyle={styles.messagesContent}
            showsVerticalScrollIndicator={false}
          >
            {messages.map((message) => (
              <MessageBubble
                key={message.id}
                text={message.text}
                isUser={message.isUser}
              />
            ))}

            {/* Loading indicator when AI is responding */}
            {isLoadingAI && (
              <View style={styles.loadingContainer}>
                <View style={styles.loadingBubble}>
                  <ActivityIndicator size="small" color={colors.textPrimary} />
                  <Text style={styles.loadingText}>Thinking...</Text>
                </View>
              </View>
            )}
          </ScrollView>

          {/* Available once anything has been shared, typed or spoken */}
          {messages.some((m) => m.isUser) && !isLoadingAI && (
            <View style={styles.doneButtonContainer}>
              <PrimaryButton
                label="I'm done reflecting"
                variant="secondary"
                onPress={handleDoneReflecting}
                disabled={isLoadingAI}
              />
            </View>
          )}

          {/* Input Bar */}
          <ChatInputBar
            value={input}
            onChangeText={setInput}
            onSend={handleSend}
            placeholder="What's going on?"
          />
        </KeyboardAvoidingView>
      </SafeAreaView>
    </PaperBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  backButton: {
    padding: spacing.xs,
  },
  title: {
    ...UI.screenTitle,
    flex: 1,
    marginLeft: spacing.md,
  },
  micButton: {
    padding: spacing.xs,
  },
  micIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.paperLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  messagesContainer: {
    flex: 1,
  },
  messagesContent: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
  },
  loadingContainer: {
    marginTop: spacing.md,
  },
  loadingBubble: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.paperLight,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 20,
    alignSelf: 'flex-start',
    gap: spacing.sm,
  },
  loadingText: {
    fontSize: 16,
    fontFamily: FONT_FAMILIES.dmSansMedium,
    color: colors.textPrimary,
  },
  doneButtonContainer: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
});

export default ChatTextScreen;