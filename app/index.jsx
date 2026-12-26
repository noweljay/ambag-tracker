import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '../components/Button';
import { useCollections } from '../components/CollectionsProvider';
import { colors, formatPeso, spacing, typography } from '../constants/theme';

export default function CollectionsScreen() {
  const router = useRouter();
  const { collections, loadCollection } = useCollections();

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Ambag Tracker</Text>

      {collections.length === 0 ? (
        <Text style={styles.empty}>No collections yet. Add one.</Text>
      ) : (
        collections.map(collection => (
          <Button
            key={collection.id}
            label={`${collection.name} (${formatPeso(collection.amount)} each)  ›`}
            onPress={async () => {
              await loadCollection(collection.id);
              router.push(`/collection/${collection.id}`);
            }}
          />
        ))
      )}

      <Button
        label="Add collection"
        primary
        onPress={() => router.push('/add-collection')}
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