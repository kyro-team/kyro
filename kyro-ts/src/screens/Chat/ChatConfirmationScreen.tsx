import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { PrimaryButton } from '../../components/chat/PrimaryButton';
import { FadeInView } from '../../components/animated/FadeInView';
import { haptics } from '../../utils/haptics';
import { PaperBackground } from "../../components/layout/PaperBackground";
import { colors, spacing, FONT_FAMILIES, UI } from '../../theme';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import { ChatStackParamList } from '../../navigation/ChatNavigator';
import { clearSession } from '../../utils/storage';

type ChatConfirmationScreenRouteProp = RouteProp<ChatStackParamList, 'ChatConfirmation'>;

const ChatConfirmationScreen: React.FC = () => {
  const navigation = useNavigation<StackNavigationProp<ChatStackParamList>>();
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
    navigation.navigate('ViewReflection', { reflections, userMessages });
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
    return action === 'saved' ? colors.primaryTeal : colors.accentCoral;
  };

  return (
    <PaperBackground variant="reflect">
      <SafeAreaView style={styles.container} edges={['top']}>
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

        </View>
          <FadeInView delay={150} style={styles.buttonsContainer}>
            {action === 'saved' && (
              <PrimaryButton
                label="View reflection"
                onPress={handleView}
                variant="secondary"
                style={styles.primaryButton}
              />
            )}

            <PrimaryButton
              label="Back to home"
              onPress={handleHome}
              variant={action === 'saved' ? 'text' : 'secondary'}
              style={styles.primaryButton}
            />
          </FadeInView>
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
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainer: {
    marginBottom: spacing.lg,
  },
  message: {
    ...UI.screenTitle,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  subMessage: {
    fontSize: 16,
    fontWeight: '400',
    fontFamily: FONT_FAMILIES.dmSansRegular,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  buttonsContainer: {
    width: '100%',
    gap: spacing.sm,
  },
  primaryButton: {
    alignSelf: 'stretch',
  },
});

export default ChatConfirmationScreen;
