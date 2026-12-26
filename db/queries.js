import { getDatabase } from './database';

export async function getCollection() {
  const db = await getDatabase();
  const collection = await db.getFirstAsync(
    'SELECT id, name, amount, created_at FROM collections ORDER BY id LIMIT 1'
  );

  return collection || null;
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
