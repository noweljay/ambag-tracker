import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, spacing, typography } from '../constants/theme';

export function StudentRow({ student, onPress }) {
  const status = student.paid ? '✔ Paid' : 'Unpaid';

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${student.name}, ${student.paid ? 'Paid' : 'Unpaid'}`}
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <Text style={styles.name}>{student.name}</Text>
      <View style={styles.statusWrap}>
        <Text style={[styles.status, student.paid ? styles.paid : styles.unpaid]}>{status}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: 56,
    paddingHorizontal: spacing.medium,
    backgroundColor: colors.buttonSurface,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  name: {
    color: colors.text,
    fontSize: typography.body,
  },
  statusWrap: {
    minWidth: 72,
    alignItems: 'flex-end',
  },
  status: {
    fontSize: typography.body,
    fontWeight: '600',
  },
  paid: {
    color: colors.paid,
  },
  unpaid: {
    color: colors.unpaid,
  },
  pressed: {
    opacity: 0.75,
  },
});