import { createContext, useContext, useState } from 'react';

const COLLECTION = { id: '1', name: 'Class Shirt', amount: 250 };
const STARTING_STUDENTS = [
  { id: '1', name: 'Ana', paid: false },
  { id: '2', name: 'Ben', paid: false },
  { id: '3', name: 'Carla', paid: true },
  { id: '4', name: 'Dan', paid: false },
];

const CollectionsContext = createContext(null);

export function CollectionsProvider({ children }) {
  const [students, setStudents] = useState(STARTING_STUDENTS);

  function toggleStudent(studentId) {
    setStudents(currentStudents => currentStudents.map(student => (
      student.id === studentId ? { ...student, paid: !student.paid } : student
    )));
  }

  return (
    <CollectionsContext.Provider value={{ collection: COLLECTION, students, toggleStudent }}>
      {children}
    </CollectionsContext.Provider>
  );
}

export function useCollections() {
  const value = useContext(CollectionsContext);
  if (!value) {
    throw new Error('useCollections must be used inside CollectionsProvider');
  }
  return value;
}