import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Message {
  id: string;
  text: string;
  isUser: boolean;
}

export interface ChatSession {
  messages: Message[];
  timestamp: number;
  mode: 'text' | 'speech';
  reflections?: string[];
}

const CHAT_SESSION_KEY = '@kyro_current_chat_session';

/**
 * Save the current chat session to AsyncStorage
 * @param session - The chat session to save
 */
export async function saveSession(session: ChatSession): Promise<void> {
  try {
    const jsonValue = JSON.stringify(session);
    await AsyncStorage.setItem(CHAT_SESSION_KEY, jsonValue);
  } catch (error) {
    console.error('Error saving chat session:', error);
  }
}

/**
 * Load the current chat session from AsyncStorage
 * @returns The saved chat session, or null if none exists
 */
export async function loadSession(): Promise<ChatSession | null> {
  try {
    const jsonValue = await AsyncStorage.getItem(CHAT_SESSION_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : null;
  } catch (error) {
    console.error('Error loading chat session:', error);
    return null;
  }
}

/**
 * Clear the current chat session from AsyncStorage
 */
export async function clearSession(): Promise<void> {
  try {
    await AsyncStorage.removeItem(CHAT_SESSION_KEY);
  } catch (error) {
    console.error('Error clearing chat session:', error);
  }
}

/**
 * Update only the reflections in the current session
 * @param reflections - Array of reflection strings
 */
export async function saveReflections(reflections: string[]): Promise<void> {
  try {
    const session = await loadSession();
    if (session) {
      session.reflections = reflections;
      await saveSession(session);
    }
  } catch (error) {
    console.error('Error saving reflections:', error);
  }
}
