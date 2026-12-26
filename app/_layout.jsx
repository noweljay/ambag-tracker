import { Stack } from 'expo-router';

import { CollectionsProvider } from '../components/CollectionsProvider';
import { colors } from '../constants/theme';

export default function RootLayout() {
  return (
    <CollectionsProvider>
      <Stack
        screenOptions={{
          contentStyle: { backgroundColor: colors.background },
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.text,
          headerTitleStyle: { color: colors.text, fontWeight: '600' },
        }}
      >
        <Stack.Screen name="index" options={{ title: 'Collections' }} />
        <Stack.Screen name="collection/[id]" options={{ title: 'Students' }} />
        <Stack.Screen name="confirm" options={{ title: 'Confirm' }} />
        <Stack.Screen name="add-collection" options={{ title: 'Add Collection' }} />
        <Stack.Screen name="add-student" options={{ title: 'Add Student' }} />
      </Stack>
    </CollectionsProvider>
  );
}