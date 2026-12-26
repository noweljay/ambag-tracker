import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Switch, Text, View } from 'react-native';

import { Button } from '../../components/Button';
import { EmptyState } from '../../components/EmptyState';
import { StudentRow } from '../../components/StudentRow';
import { TotalHeader } from '../../components/TotalHeader';
import { useCollections } from '../../components/CollectionsProvider';
import { colors, spacing, typography } from '../../constants/theme';

export default function StudentsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { collection, students, loadCollection } = useCollections();

  useEffect(() => {
    loadCollection(id);
  }, [id]);
  const [unpaidOnly, setUnpaidOnly] = useState(false);
  const filteredStudents = students.filter(student => !unpaidOnly || !student.paid);
  const collected = students.filter(student => student.paid).length * collection.amount;

  return (
    <ScrollView contentContainerStyle={styles.screen}>
      <Text style={styles.title}>{collection.name}</Text>
      <TotalHeader collected={collected} expected={students.length * collection.amount} />

      <View style={styles.filterRow}>
        <Text style={styles.filterLabel}>Show unpaid only</Text>
        <Switch
          accessibilityLabel="Show unpaid only"
          value={unpaidOnly}
          onValueChange={setUnpaidOnly}
          trackColor={{ false: colors.unpaid, true: colors.primary }}
          thumbColor={colors.background}
        />
      </View>

      <Button
        label="Add student"
        primary
        onPress={() => router.push({
          pathname: '/add-student',
          params: { collectionId: String(id) },
        })}
      />

      {students.length === 0 ? (
        <EmptyState message="No students yet." />
      ) : filteredStudents.length === 0 ? (
        <Text style={styles.everyonePaid}>Everyone has paid.</Text>
      ) : (
        <View style={styles.rows}>
          {filteredStudents.map(student => (
            <StudentRow
              key={student.id}
              student={student}
              onPress={() => router.push({
                pathname: '/confirm',
                params: { studentId: student.id, collectionId: String(id) },
              })}
            />
          ))}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flexGrow: 1,
    padding: spacing.screen,
    backgroundColor: colors.background,
  },
  title: {
    color: colors.text,
    fontSize: typography.title,
    fontWeight: '700',
    marginBottom: spacing.small,
  },
  filterRow: {
    minHeight: 56,
    marginVertical: spacing.small,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  filterLabel: {
    color: colors.text,
    fontSize: typography.body,
  },
  rows: {
    gap: spacing.small,
  },
  everyonePaid: {
    color: colors.text,
    fontSize: typography.body,
    marginTop: spacing.small,
  },
});