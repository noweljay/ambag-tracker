import { useLocalSearchParams, useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '../components/Button';
import { useCollections } from '../components/CollectionsProvider';
import { colors, spacing, typography } from '../constants/theme';

export default function ConfirmScreen() {
  const router = useRouter();
  const { studentId } = useLocalSearchParams();
  const { students, toggleStudent } = useCollections();
  const student = students.find(item => item.id === String(studentId));

  if (!student) {
    return (
      <View style={styles.screen}>
        <Text style={styles.question}>Student not found.</Text>
        <Button label="Back" onPress={() => router.back()} />
      </View>
    );
  }

  const nextStatus = student.paid ? 'unpaid' : 'paid';

  return (
    <View style={styles.screen}>
      <Text style={styles.question}>Mark {student.name} as {nextStatus}?</Text>
      <Button
        label="Confirm"
        primary
        onPress={async () => {
          await toggleStudent(student.id);
          router.back();
        }}
      />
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
  question: {
    color: colors.text,
    fontSize: typography.total,
    marginBottom: spacing.large,
  },
});