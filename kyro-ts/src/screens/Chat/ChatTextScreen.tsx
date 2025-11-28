import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  ImageBackground,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { MessageBubble } from '../../components/chat/MessageBubble';
import { ChatInputBar } from '../../components/chat/ChatInputBar';
import { FollowUpButtons } from '../../components/chat/FollowUpButtons';
import { colors, spacing, FONT_FAMILIES } from '../../theme';

interface Message {
  id: string;
  text: string;
  isUser: boolean;
}

type ChatMode = 'intro' | 'typing' | 'sent' | 'followup';

interface ChatTextScreenProps {
  navigation: any;
}

const ChatTextScreen: React.FC<ChatTextScreenProps> = ({ navigation }) => {
  const [mode, setMode] = useState<ChatMode>('intro');
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'How was the park with Jamie?',
      isUser: false,
    },
  ]);

  const handleSend = () => {
    if (input.trim().length === 0) return;

    // Add user message
    const newMessage: Message = {
      id: Date.now().toString(),
      text: input.trim(),
      isUser: true,
    };

    setMessages([...messages, newMessage]);
    setInput('');
    setMode('sent');

    // Simulate follow-up question after a brief delay
    setTimeout(() => {
      const followUpMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: "That's so lovely to hear. Anything else you want to add?",
        isUser: false,
      };
      setMessages(prev => [...prev, followUpMessage]);
      setMode('followup');
    }, 800);
  };

  const handleYes = () => {
    setMode('typing');
  };

  const handleNo = () => {
    // Navigate to reflection summary
    navigation.navigate('ChatReflection');
  };

  const handleSpeakInstead = () => {
    navigation.navigate('InputSwitching', { mode: 'speech' });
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
          </ScrollView>

          {/* Follow-up buttons (shown in followup mode) */}
          {mode === 'followup' && (
            <FollowUpButtons onYes={handleYes} onNo={handleNo} />
          )}

          {/* Speak Instead button */}
          {(mode === 'intro' || mode === 'followup') && (
            <TouchableOpacity onPress={handleSpeakInstead} style={styles.speakInsteadButton}>
              <Text style={styles.speakInsteadText}>Speak Instead</Text>
            </TouchableOpacity>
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
  speakInsteadButton: {
    alignSelf: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.sm,
  },
  speakInsteadText: {
    fontSize: 16,
    fontWeight: '500',
    fontFamily: FONT_FAMILIES.dmSansMedium,
    color: colors.textPrimary,
    textDecorationLine: 'underline',
  },
});

export default ChatTextScreen;
