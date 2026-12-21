import React, { useEffect, useState } from 'react';
import { BackHandler, Platform, SafeAreaView, ScrollView, StatusBar, Text, TouchableOpacity, View } from 'react-native';

const FEE = 250;
const START = [
  { id: 1, name: 'Ana', paid: false },
  { id: 2, name: 'Ben', paid: false },
  { id: 3, name: 'Carla', paid: true },
  { id: 4, name: 'Dan', paid: false },
];

export default function App() {
  const [students, setStudents] = useState(START);
  const [screen, setScreen] = useState('home');
  const [picked, setPicked] = useState(null);
  const [unpaidOnly, setUnpaidOnly] = useState(false);
  const total = students.filter(s => s.paid).length * FEE;
  const back = () => setScreen(screen === 'confirm' ? 'list' : 'home');

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (screen === 'home') return false;
      back();
      return true;
    });
    return () => sub.remove();
  }, [screen]);

  const confirm = () => {
    setStudents(students.map(s => (s.id === picked.id ? { ...s, paid: !s.paid } : s)));
    setScreen('list');
  };

  const Button = ({ label, onPress }) => (
    <TouchableOpacity onPress={onPress} style={styles.button}>
      <Text style={styles.text}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.page}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Text style={styles.title}>Ambag Tracker</Text>

        {screen === 'home' && (
          <Button label={`Class Shirt (₱${FEE} each)  ›`} onPress={() => setScreen('list')} />
        )}

        {screen === 'list' && (
          <View>
            <Button label="‹ Back" onPress={back} />
            <Text style={styles.total}>
              Collected: ₱{total} of ₱{students.length * FEE}
            </Text>
            <Button
              label={unpaidOnly ? 'Show all' : 'Show unpaid only'}
              onPress={() => setUnpaidOnly(!unpaidOnly)}
            />
            {unpaidOnly && students.every(s => s.paid) && (
              <Text style={styles.total}>Everyone has paid.</Text>
            )}
            {students.filter(s => !unpaidOnly || !s.paid).map(s => (
              <Button
                key={s.id}
                label={`${s.name}  •  ${s.paid ? '✔ Paid' : 'Unpaid'}`}
                onPress={() => { setPicked(s); setScreen('confirm'); }}
              />
            ))}
          </View>
        )}

        {screen === 'confirm' && (
          <View>
            <Text style={styles.total}>
              Mark {picked.name} as {picked.paid ? 'unpaid' : 'paid'}?
            </Text>
            <Button label="Confirm" onPress={confirm} />
            <Button label="Cancel" onPress={back} />
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = {
  page: { flex: 1, backgroundColor: '#fff', paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#111', marginBottom: 16 },
  total: { fontSize: 20, color: '#111', marginVertical: 12 },
  button: { backgroundColor: '#e6f0ff', padding: 18, borderRadius: 10, marginBottom: 10 },
  text: { fontSize: 18, color: '#111' },
};