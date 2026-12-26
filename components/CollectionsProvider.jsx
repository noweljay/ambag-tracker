import { createContext, useContext, useEffect, useState } from 'react';

import { initializeDatabase } from '../db/database';
import {
  addCollection,
  addStudent,
  getCollections,
  getCollection,
  getStudents,
  setStudentPaid,
} from '../db/queries';

const CollectionsContext = createContext(null);

export function CollectionsProvider({ children }) {
  const [collections, setCollections] = useState([]);
  const [collection, setCollection] = useState(null);
  const [students, setStudents] = useState([]);

  async function refreshCollections() {
    const loadedCollections = await getCollections();
    setCollections(loadedCollections);
    return loadedCollections;
  }

  async function loadCollection(collectionId) {
    const loadedCollection = await getCollection(collectionId);
    if (!loadedCollection) {
      setCollection(null);
      setStudents([]);
      return;
    }

    const loadedStudents = await getStudents(loadedCollection.id);
    setCollection(loadedCollection);
    setStudents(loadedStudents);
  }

  useEffect(() => {
    let active = true;

    async function loadDatabase() {
      await initializeDatabase();
      const loadedCollections = await getCollections();

      if (active) {
        setCollections(loadedCollections);
        if (loadedCollections.length > 0) {
          await loadCollection(loadedCollections[0].id);
        }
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

  async function createCollection(name, amount) {
    const collectionId = await addCollection(name, amount);
    await refreshCollections();
    await loadCollection(collectionId);
    return collectionId;
  }

  async function createStudent(name, collectionId) {
    const targetCollectionId = collectionId || collection?.id;
    if (!targetCollectionId) return null;

    const studentId = await addStudent(targetCollectionId, name);
    await loadCollection(targetCollectionId);
    return studentId;
  }

  return (
    <CollectionsContext.Provider value={{
      collections,
      collection: collection || { id: null, name: 'Loading...', amount: 250 },
      students,
      refreshCollections,
      loadCollection,
      toggleStudent,
      createCollection,
      createStudent,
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