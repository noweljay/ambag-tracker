import * as SQLite from 'expo-sqlite';

let database;

export function getDatabase() {
  if (!database) {
    database = SQLite.openDatabaseAsync('ambag-tracker.db');
  }
  return database;
}

export async function initializeDatabase() {
  const db = await getDatabase();

  await db.execAsync(`
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS collections (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      amount INTEGER NOT NULL,
      created_at TEXT
    );

    CREATE TABLE IF NOT EXISTS students (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      collection_id INTEGER NOT NULL,
      name TEXT NOT NULL,
      paid INTEGER NOT NULL DEFAULT 0,
      paid_at TEXT,
      FOREIGN KEY (collection_id) REFERENCES collections(id) ON DELETE CASCADE
    );
  `);

  const existing = await db.getFirstAsync(
    'SELECT id FROM collections LIMIT 1'
  );

  if (!existing) {
    const createdAt = new Date().toISOString();
    const collectionResult = await db.runAsync(
      'INSERT INTO collections (name, amount, created_at) VALUES (?, ?, ?)',
      'Class Shirt',
      250,
      createdAt
    );

    await db.runAsync(
      'INSERT INTO students (collection_id, name, paid, paid_at) VALUES (?, ?, ?, ?)',
      collectionResult.lastInsertRowId,
      'Ana',
      0,
      null
    );
    await db.runAsync(
      'INSERT INTO students (collection_id, name, paid, paid_at) VALUES (?, ?, ?, ?)',
      collectionResult.lastInsertRowId,
      'Ben',
      0,
      null
    );
    await db.runAsync(
      'INSERT INTO students (collection_id, name, paid, paid_at) VALUES (?, ?, ?, ?)',
      collectionResult.lastInsertRowId,
      'Carla',
      1,
      createdAt
    );
    await db.runAsync(
      'INSERT INTO students (collection_id, name, paid, paid_at) VALUES (?, ?, ?, ?)',
      collectionResult.lastInsertRowId,
      'Dan',
      0,
      null
    );
  }
}
