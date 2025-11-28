import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GradientBackground } from '../../components/chat/GradientBackground';
import { BackButton } from '../../components/chat/BackButton';
import { colors, spacing, FONT_FAMILIES } from '../../theme';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { ChatStackParamList } from '../../navigation/ChatNavigator';

type InputSwitchingScreenRouteProp = RouteProp<ChatStackParamList, 'InputSwitching'>;

const InputSwitchingScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute<InputSwitchingScreenRouteProp>();
  const mode = route.params?.mode || 'chat';

  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Fade in animation
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 400,
      useNativeDriver: true,
    }).start();

    // Auto-transition after 1.2 seconds
    const timeout = setTimeout(() => {
      const nextScreen = mode === 'chat' ? 'ChatText' : 'ChatMicReady';
      navigation.replace(nextScreen as never);
    }, 1200);

    return () => clearTimeout(timeout);
  }, [fadeAnim, mode, navigation]);

  const handleBack = () => {
    navigation.goBack();
  };

  const getHeading = () => {
    return mode === 'chat' ? 'Loading chat...' : 'Loading speech...';
  };

  return (
    <GradientBackground>
      <BackButton onPress={handleBack} />
      <SafeAreaView style={styles.container} edges={['top']}>
        <Animated.View
          style={[
            styles.content,
            {
              opacity: fadeAnim,
            },
          ]}
        >
          <Text style={styles.heading}>{getHeading()}</Text>
          <Text style={styles.subtext}>
            Switching inputs? Don't worry,{'\n'}KYRO will remember what you said.
          </Text>
        </Animated.View>
      </SafeAreaView>
    </GradientBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    alignItems: 'flex-start',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    paddingBottom: 200,
  },
  heading: {
    fontSize: 48,
    fontWeight: '700',
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: colors.textPrimary,
    marginBottom: spacing.md,
    lineHeight: 56,
  },
  subtext: {
    fontSize: 18,
    fontWeight: '400',
    fontFamily: FONT_FAMILIES.dmSansRegular,
    fontStyle: 'italic',
    color: colors.textPrimary,
    lineHeight: 28,
  },
});

export default InputSwitchingScreen;
