import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

import { Button } from '../components/Button';
import { useCollections } from '../components/CollectionsProvider';
import { colors, spacing, typography } from '../constants/theme';

export default function AddCollectionScreen() {
  const router = useRouter();
  const { createCollection } = useCollections();
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [error, setError] = useState('');

  async function saveCollection() {
    const parsedAmount = Number(amount);

    if (!name.trim()) {
      setError('Enter a collection name.');
      return;
    }
    if (!Number.isInteger(parsedAmount) || parsedAmount <= 0) {
      setError('Enter an amount greater than 0.');
      return;
    }

    const collectionId = await createCollection(name, parsedAmount);
    router.replace(`/collection/${collectionId}`);
  }

  return (
    <View style={styles.screen}>
      <Text style={styles.label}>Collection name</Text>
      <TextInput
        value={name}
        onChangeText={setName}
        placeholder="Example: Yearbook"
        placeholderTextColor={colors.unpaid}
        style={styles.input}
        accessibilityLabel="Collection name"
      />

      <Text style={styles.label}>Amount per student</Text>
      <TextInput
        value={amount}
        onChangeText={setAmount}
        placeholder="Example: 250"
        placeholderTextColor={colors.unpaid}
        keyboardType="number-pad"
        style={styles.input}
        accessibilityLabel="Amount per student"
      />

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <Button label="Save" primary onPress={saveCollection} />
      <Button label="Cancel" onPress={() => router.back()} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: spacing.screen,
    backgroundColor: colors.background,
  },
  label: {
    color: colors.text,
    fontSize: typography.body,
    marginBottom: spacing.small,
  },
  input: {
    minHeight: 56,
    borderWidth: 1,
    borderColor: colors.unpaid,
    borderRadius: 10,
    color: colors.text,
    fontSize: typography.body,
    marginBottom: spacing.large,
    paddingHorizontal: spacing.medium,
  },
  error: {
    color: '#B00020',
    fontSize: typography.body,
    marginBottom: spacing.small,
  },
});
