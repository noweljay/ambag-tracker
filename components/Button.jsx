import { Pressable, StyleSheet, Text } from 'react-native';

import { colors, spacing, typography } from '../constants/theme';

export function Button({ label, onPress, primary = false }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        primary && styles.primaryButton,
        pressed && styles.pressed,
      ]}
    >
      <Text style={[styles.label, primary && styles.primaryLabel]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 56,
    justifyContent: 'center',
    paddingHorizontal: spacing.medium,
    paddingVertical: spacing.small,
    backgroundColor: colors.buttonSurface,
    borderRadius: 10,
    marginBottom: spacing.small,
  },
  primaryButton: {
    backgroundColor: colors.primary,
  },
  label: {
    color: colors.text,
    fontSize: typography.body,
  },
  primaryLabel: {
    color: colors.primaryText,
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.75,
  },
});