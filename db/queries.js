import { getDatabase } from './database';

export async function getCollections() {
  const db = await getDatabase();
  return db.getAllAsync(
    'SELECT id, name, amount, created_at FROM collections ORDER BY id'
  );
}

export async function getCollection(collectionId) {
  const db = await getDatabase();
  if (collectionId) {
    return db.getFirstAsync(
      'SELECT id, name, amount, created_at FROM collections WHERE id = ?',
      collectionId
    );
  }

  return db.getFirstAsync(
    'SELECT id, name, amount, created_at FROM collections ORDER BY id LIMIT 1'
  );
}

export async function addCollection(name, amount) {
  const db = await getDatabase();
  const result = await db.runAsync(
    'INSERT INTO collections (name, amount, created_at) VALUES (?, ?, ?)',
    name.trim(),
    amount,
    new Date().toISOString()
  );

  return result.lastInsertRowId;
}

export async function addStudent(collectionId, name) {
  const db = await getDatabase();
  const result = await db.runAsync(
    'INSERT INTO students (collection_id, name, paid, paid_at) VALUES (?, ?, 0, NULL)',
    collectionId,
    name.trim()
  );

  return result.lastInsertRowId;
}

export async function getStudents(collectionId) {
  const db = await getDatabase();
  const rows = await db.getAllAsync(
    'SELECT id, collection_id, name, paid, paid_at FROM students WHERE collection_id = ? ORDER BY id',
    collectionId
  );

  return rows.map(row => ({
    id: String(row.id),
    collectionId: row.collection_id,
    name: row.name,
    paid: Boolean(row.paid),
    paidAt: row.paid_at,
  }));
}

export async function setStudentPaid(studentId, paid) {
  const db = await getDatabase();
  await db.runAsync(
    'UPDATE students SET paid = ?, paid_at = ? WHERE id = ?',
    paid ? 1 : 0,
    paid ? new Date().toISOString() : null,
    studentId
  );
}
