import { createContext, useContext, useEffect, useState } from 'react';

import { initializeDatabase } from '../db/database';
import { getCollection, getStudents, setStudentPaid } from '../db/queries';

const CollectionsContext = createContext(null);

export function CollectionsProvider({ children }) {
  const [collection, setCollection] = useState(null);
  const [students, setStudents] = useState([]);

  useEffect(() => {
    let active = true;

    async function loadDatabase() {
      await initializeDatabase();
      const loadedCollection = await getCollection();
      const loadedStudents = await getStudents(loadedCollection.id);

      if (active) {
        setCollection(loadedCollection);
        setStudents(loadedStudents);
      }
    }

    loadDatabase();
    return () => {
      active = false;
    };
  }, []);

  async function toggleStudent(studentId) {
    const student = students.find(item => String(item.id) === String(studentId));
    if (!student || !collection) return;

    await setStudentPaid(studentId, !student.paid);
    const loadedStudents = await getStudents(collection.id);
    setStudents(loadedStudents);
  }

  return (
    <CollectionsContext.Provider value={{
      collection: collection || { id: null, name: 'Loading...', amount: 250 },
      students,
      toggleStudent,
    }}>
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