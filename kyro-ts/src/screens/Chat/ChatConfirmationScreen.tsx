import React, { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { PrimaryButton } from '../../components/chat/PrimaryButton';
import { FadeInView } from '../../components/animated/FadeInView';
import { ParallaxBackground } from '../../components/animated/ParallaxBackground';
import { haptics } from '../../utils/haptics';
import { colors, spacing, FONT_FAMILIES } from '../../theme';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { ChatStackParamList } from '../../navigation/ChatNavigator';
import { clearSession } from '../../utils/storage';

type ChatConfirmationScreenRouteProp = RouteProp<ChatStackParamList, 'ChatConfirmation'>;

const ChatConfirmationScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute<ChatConfirmationScreenRouteProp>();
  const action = route.params?.action || 'deleted';
  const reflections = route.params?.reflections || [];
  const userMessages = route.params?.userMessages || [];

  useEffect(() => {
    // Trigger haptic feedback on mount
    if (action === 'saved') {
      haptics.success();
      // Clear session storage after successful save
      clearSession();
    } else {
      haptics.warning();
    }
  }, [action]);

  const handleView = () => {
    navigation.navigate('ViewReflection' as never, {
      reflections,
      userMessages,
    } as never);
  };

  const handleHome = () => {
    navigation.navigate('Home' as never);
  };

  const getMessage = () => {
    return action === 'saved' ? 'Reflection stored!' : 'Reflection deleted!';
  };

  const getSubMessage = () => {
    return action === 'saved'
      ? 'Your thoughts have been safely preserved.'
      : 'This reflection has been removed.';
  };

  const getIcon = () => {
    return action === 'saved' ? 'checkmark-circle' : 'close-circle';
  };

  const getIconColor = () => {
    return action === 'saved' ? '#157B7B' : '#C17B5E';
  };

  return (
    <ParallaxBackground
      source={require('../../../assets/chat_loading_background.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
        <View style={styles.content}>
          <FadeInView delay={0} style={styles.iconContainer}>
            <Ionicons
              name={getIcon() as any}
              size={80}
              color={getIconColor()}
            />
          </FadeInView>

          <FadeInView delay={80}>
            <Text style={styles.message}>{getMessage()}</Text>
            <Text style={styles.subMessage}>{getSubMessage()}</Text>
          </FadeInView>

          <FadeInView delay={150} style={styles.buttonsContainer}>
            {action === 'saved' && (
              <PrimaryButton
                label="View reflection"
                onPress={handleView}
                variant="primary"
                style={styles.primaryButton}
              />
            )}

            <TouchableOpacity
              onPress={handleHome}
              style={styles.homeButton}
            >
              <Text style={styles.homeButtonText}>
                {action === 'saved' ? 'Back to home' : 'Go to home'}
              </Text>
            </TouchableOpacity>
          </FadeInView>
        </View>
      </SafeAreaView>
    </ParallaxBackground>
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
    paddingHorizontal: spacing.xl,
  },
  iconContainer: {
    marginBottom: spacing.lg,
  },
  message: {
    fontSize: 38,
    fontWeight: '700',
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  subMessage: {
    fontSize: 16,
    fontWeight: '400',
    fontFamily: FONT_FAMILIES.dmSansRegular,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.xxxl,
    maxWidth: '80%',
  },
  buttonsContainer: {
    width: '100%',
    gap: spacing.md,
    alignItems: 'center',
  },
  primaryButton: {
    minWidth: 220,
  },
  homeButton: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
  },
  homeButtonText: {
    fontSize: 16,
    fontWeight: '500',
    fontFamily: FONT_FAMILIES.dmSansMedium,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});

export default ChatConfirmationScreen;
