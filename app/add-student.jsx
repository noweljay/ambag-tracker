import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

import { Button } from '../components/Button';
import { useCollections } from '../components/CollectionsProvider';
import { colors, spacing, typography } from '../constants/theme';

export default function AddStudentScreen() {
  const router = useRouter();
  const { collectionId } = useLocalSearchParams();
  const { collection, loadCollection, createStudent } = useCollections();
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (collectionId) loadCollection(collectionId);
  }, [collectionId]);

  async function saveStudent() {
    if (!name.trim()) {
      setError('Enter a student name.');
      return;
    }

    await createStudent(name, String(collectionId));
    router.back();
  }

  return (
    <View style={styles.screen}>
      <Text style={styles.label}>Student name</Text>
      <TextInput
        value={name}
        onChangeText={setName}
        placeholder="Example: Eva"
        placeholderTextColor={colors.unpaid}
        style={styles.input}
        accessibilityLabel="Student name"
      />

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <Button label="Save" primary onPress={saveStudent} />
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
