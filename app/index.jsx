import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '../components/Button';
import { useCollections } from '../components/CollectionsProvider';
import { colors, formatPeso, spacing, typography } from '../constants/theme';

export default function CollectionsScreen() {
  const router = useRouter();
  const { collection } = useCollections();

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Ambag Tracker</Text>
      <Button
        label={`${collection.name} (${formatPeso(collection.amount)} each)  ›`}
        onPress={() => router.push(`/collection/${collection.id}`)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: spacing.screen,
    backgroundColor: colors.background,
  },
  title: {
    color: colors.text,
    fontSize: typography.title,
    fontWeight: '700',
    marginBottom: spacing.large,
  },
});