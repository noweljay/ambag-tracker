import { StyleSheet, Text } from 'react-native';

import { colors, formatPeso, spacing, typography } from '../constants/theme';

export function TotalHeader({ collected, expected }) {
  return (
    <Text style={styles.total}>
      Collected: {formatPeso(collected)} of {formatPeso(expected)}
    </Text>
  );
}

const styles = StyleSheet.create({
  total: {
    color: colors.text,
    fontSize: typography.total,
    marginVertical: spacing.small,
  },
});