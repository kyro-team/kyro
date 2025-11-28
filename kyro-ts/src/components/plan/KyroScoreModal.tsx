import React from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity, TouchableWithoutFeedback } from 'react-native';
import { colors, spacing } from '../../theme';

interface KyroScoreModalProps {
  visible: boolean;
  onClose: () => void;
}

export const KyroScoreModal: React.FC<KyroScoreModalProps> = ({ visible, onClose }) => {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback>
            <View style={styles.modalContent}>
              <Text style={styles.title}>What's a Kyro{'\n'}Score?</Text>

              <Text style={styles.description}>
                Your score reflects how well you're listening to yourself. It notices burnout, analyzing & noticing your emotional patterns and scheduling in ways that prevent burnout.
              </Text>

              <Text style={styles.description}>
                A high score means you're staying aware and taking action when you need rest. It's about self-awareness, not productivity.
              </Text>

              <TouchableOpacity style={styles.okButton} onPress={onClose}>
                <Text style={styles.okButtonText}>OK</Text>
              </TouchableOpacity>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },
  modalContent: {
    backgroundColor: colors.paperLight,
    borderRadius: 24,
    borderWidth: 2.5,
    borderColor: colors.textPrimary,
    padding: spacing.xl,
    width: '100%',
    maxWidth: 400,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 10,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: colors.textPrimary,
    lineHeight: 38,
    marginBottom: spacing.lg,
  },
  description: {
    fontSize: 16,
    fontWeight: '400',
    color: colors.textPrimary,
    lineHeight: 24,
    marginBottom: spacing.md,
  },
  okButton: {
    backgroundColor: colors.primaryTeal,
    borderWidth: 2.5,
    borderColor: colors.textPrimary,
    borderRadius: 100,
    paddingVertical: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  okButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.paperLight,
  },
});
