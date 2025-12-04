import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  ImageBackground,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { MessageBubble } from '../../components/chat/MessageBubble';
import { ChatInputBar } from '../../components/chat/ChatInputBar';
import { colors, spacing, FONT_FAMILIES } from '../../theme';
import { sendMessage, generateReflections } from '../../services/gemini';
import {
  saveSession,
  loadSession,
  type Message,
  type ChatSession,
} from '../../utils/storage';

type ChatMode = 'intro' | 'typing' | 'sent' | 'followup' | 'loading';

interface ChatTextScreenProps {
  navigation: any;
}

const ChatTextScreen: React.FC<ChatTextScreenProps> = ({ navigation }) => {
  const [mode, setMode] = useState<ChatMode>('intro');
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

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    scrollViewRef.current?.scrollToEnd({ animated: true });
  }, [messages]);

  const loadSavedSession = async () => {
    const session = await loadSession();
    if (session && session.mode === 'text' && session.messages.length > 0) {
      setMessages(session.messages);
      // Determine mode based on last message
      const lastMessage = session.messages[session.messages.length - 1];
      if (!lastMessage.isUser) {
        setMode('followup');
      } else {
        setMode('typing');
      }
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
    setMode('loading');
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
      setMode('followup');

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
      setMode('followup');

      await saveCurrentSession(finalMessages);
    } finally {
      setIsLoadingAI(false);
    }
  };

  const handleDoneReflecting = async () => {
    try {
      // Extract only user messages for reflection generation
      const userMessages = messages
        .filter(msg => msg.isUser)
        .map(msg => msg.text);

      if (userMessages.length === 0) {
        // If no user messages, just navigate with default
        navigation.navigate('ChatReflection', { reflections: [] });
        return;
      }

      // Generate reflections using Gemini
      setIsLoadingAI(true);
      const reflections = await generateReflections(userMessages);

      // Navigate to ChatThinking first (for the processing animation)
      navigation.navigate('ChatThinking', {
        reflections,
        userMessages,
      });
    } catch (error) {
      console.error('Error generating reflections:', error);
      // Navigate with empty reflections on error
      navigation.navigate('ChatThinking', {
        reflections: [],
        userMessages: messages.filter(msg => msg.isUser).map(msg => msg.text),
      });
    } finally {
      setIsLoadingAI(false);
    }
  };

  const handleBack = () => {
    navigation.goBack();
  };

  const handleMicPress = () => {
    navigation.navigate('InputSwitching', { mode: 'speech' });
  };

  return (
    <ImageBackground
      source={require('../../../assets/chat_loading_background.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <SafeAreaView style={styles.container} edges={['top']}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.keyboardView}
          keyboardVerticalOffset={0}
        >
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={handleBack} style={styles.backButton}>
              <Ionicons name="arrow-back" size={28} color={colors.textPrimary} />
            </TouchableOpacity>
            <Text style={styles.title}>Let's chat...</Text>
            <TouchableOpacity onPress={handleMicPress} style={styles.micButton}>
              <View style={styles.micIconContainer}>
                <Ionicons name="mic" size={24} color={colors.textPrimary} />
              </View>
            </TouchableOpacity>
          </View>

          {/* Messages */}
          <ScrollView
            ref={scrollViewRef}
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

          {/* "I'm done reflecting!" button (shown in followup mode) */}
          {mode === 'followup' && (
            <View style={styles.doneButtonContainer}>
              <TouchableOpacity 
                style={styles.doneButton} 
                onPress={handleDoneReflecting}
                disabled={isLoadingAI}
              >
                <Text style={styles.doneButtonText}>I'm done reflecting!</Text>
              </TouchableOpacity>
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
    fontSize: 28,
    fontWeight: '700',
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: colors.textPrimary,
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
    borderWidth: 2.5,
    borderColor: colors.textPrimary,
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
    borderWidth: 2,
    borderColor: colors.textPrimary,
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
  doneButton: {
    backgroundColor: colors.paperLight,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: 28,
    borderWidth: 2.5,
    borderColor: colors.textPrimary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  doneButtonText: {
    fontSize: 18,
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: colors.textPrimary,
  },
});

export default ChatTextScreen;