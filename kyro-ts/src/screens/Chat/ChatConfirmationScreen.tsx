import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ImageBackground } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PrimaryButton } from '../../components/chat/PrimaryButton';
import { colors, spacing, FONT_FAMILIES } from '../../theme';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { ChatStackParamList } from '../../navigation/ChatNavigator';

type ChatConfirmationScreenRouteProp = RouteProp<ChatStackParamList, 'ChatConfirmation'>;

const ChatConfirmationScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute<ChatConfirmationScreenRouteProp>();
  const action = route.params?.action || 'deleted';

  useEffect(() => {
    // Auto-dismiss after 3 seconds
    const timer = setTimeout(() => {
      navigation.navigate('Home' as never);
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigation]);

  const handleUndo = () => {
    // Go back to the save screen
    navigation.goBack();
  };

  const getMessage = () => {
    switch (action) {
      case 'deleted':
        return 'Reflection\ndeleted!';
      case 'saved':
        return 'Reflection\nsaved!';
      default:
        return 'Done!';
    }
  };

  return (
    <ImageBackground
      source={require('../../../assets/chat_loading_background.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <SafeAreaView style={styles.container} edges={['top']}>
        <View style={styles.content}>
          <Text style={styles.message}>{getMessage()}</Text>
          <PrimaryButton
            label="Undo"
            onPress={handleUndo}
            variant="secondary"
            style={styles.button}
          />
        </View>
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
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    gap: spacing.xl,
  },
  message: {
    fontSize: 42,
    fontWeight: '700',
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: colors.textPrimary,
    textAlign: 'center',
    lineHeight: 50,
  },
  button: {
    minWidth: 180,
  },
});

export default ChatConfirmationScreen;
