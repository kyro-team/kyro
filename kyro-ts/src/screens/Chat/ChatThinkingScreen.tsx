import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SvgXml } from 'react-native-svg';
import { BackButton } from '../../components/chat/BackButton';
import { LoadingBar } from '../../components/chat/LoadingBar';
import { FadeInView } from '../../components/animated/FadeInView';
import { ParallaxBackground } from '../../components/animated/ParallaxBackground';
import { haptics } from '../../utils/haptics';
import { colors, spacing, FONT_FAMILIES } from '../../theme';

const facesSvg = `<svg width="1763" height="1709" viewBox="0 0 1763 1709" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M1276.65 578.325C1493.74 443.316 1638.11 403.237 1709.75 458.113C1840.58 558.329 1728.9 975.164 1374.66 1708.66L1255.75 1688.74L1371.81 1368.91C1263.71 1372.08 1152.66 1380.1 1104.81 1335.56C1069.05 1302.26 1061.76 1233.69 1059.83 1215.63C1053.03 1151.75 1075.25 1133.84 1056.6 1090.37C1039.14 1049.7 1007.07 1035.98 1012.76 1007.62C1015.87 992.088 1027.25 987.488 1043.02 969.87C1067.65 942.357 1075.49 913.832 1086.58 873.551C1112.8 778.248 1086.07 742.806 1105.57 692.245C1119.66 655.691 1158.75 609.051 1276.64 578.31L1276.65 578.325ZM335.758 3.77637C425.419 -7.95161 525.7 -4.19499 686.509 195.622L729.498 272.047C775.671 421.711 748.819 470.861 742.729 509.639C734.319 563.283 693.372 580.65 668.378 676.487C657.814 716.995 650.327 745.676 657.919 781.893C662.775 805.08 670.348 814.775 665.264 829.812C655.992 857.275 621.29 853.109 585.759 879.657C547.798 908.035 558.106 934.703 520.205 986.738C509.485 1001.44 468.794 1057.29 421.089 1068.27C357.248 1082.94 274.099 1018.82 216.698 912.71L113.157 1299.13L0 1256.84C60.0942 442.864 172.021 25.1951 335.758 3.77637Z" fill="#FDFADB"/>
</svg>`;

const STATUS_STEPS = [
  { text: 'Interesting...', progress: 0.33 },
  { text: 'Processing...', progress: 0.66 },
  { text: 'Thinking...', progress: 1 },
];

interface ChatThinkingScreenProps {
  navigation: any;
  route: any;
}

const ChatThinkingScreen: React.FC<ChatThinkingScreenProps> = ({ navigation, route }) => {
  const reflections = route.params?.reflections || [];
  const userMessages = route.params?.userMessages || [];
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState(STATUS_STEPS[0].text);

  useEffect(() => {
    const timers = STATUS_STEPS.map((step, index) =>
      setTimeout(() => {
        setStatusText(step.text);
        setProgress(step.progress);
        haptics.light(); // Haptic feedback on status change
      }, index * 1000)
    );

    return () => {
      timers.forEach(clearTimeout);
    };
  }, []);

  useEffect(() => {
    // Simulate processing time then navigate to reflection
    const timer = setTimeout(() => {
      navigation.navigate('ChatReflection', {
        reflections,
        userMessages,
      });
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigation, reflections, userMessages]);

  const handleBack = () => {
    // Navigate back to ChatText to avoid navigation stack issues
    navigation.navigate("ChatText");
  };

  return (
    <ParallaxBackground
      source={require('../../../assets/chat_loading_background.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.svgContainer}>
        <SvgXml xml={facesSvg} width="100%" height="100%" preserveAspectRatio="xMidYMid slice" />
      </View>
      <BackButton onPress={handleBack} />
      <SafeAreaView style={styles.container} edges={['top']}>
        <FadeInView delay={100} style={styles.content}>
          <Text style={styles.title}>{statusText}</Text>
          <LoadingBar progress={progress} animated={true} />
        </FadeInView>
      </SafeAreaView>
    </ParallaxBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  svgContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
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
  title: {
    fontSize: 42,
    fontWeight: '700',
    fontFamily: FONT_FAMILIES.dmSansBold,
    color: colors.textPrimary,
    textAlign: 'center',
  },
});

export default ChatThinkingScreen;
