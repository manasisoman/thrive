import Database from "better-sqlite3";
import path from "path";

const DB_PATH = path.join(process.cwd(), "thrive.db");

let db: Database.Database | null = null;

export function getDb(): Database.Database {
  if (!db) {
    db = new Database(DB_PATH);
    db.pragma("journal_mode = WAL");
    initializeDb(db);
  }
  return db;
}

function initializeDb(db: Database.Database) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      environments TEXT NOT NULL DEFAULT '["work","social","family"]',
      interests TEXT NOT NULL DEFAULT '{}',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS saved_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id TEXT NOT NULL,
      item_id TEXT NOT NULL,
      item_data TEXT NOT NULL,
      saved_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (user_id) REFERENCES users(id),
      UNIQUE(user_id, item_id)
    );

    CREATE TABLE IF NOT EXISTS reading_history (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id TEXT NOT NULL,
      item_id TEXT NOT NULL,
      environment TEXT NOT NULL,
      read_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (user_id) REFERENCES users(id)
    );
  `);
}

export function getOrCreateUser(
  id: string,
  name: string,
  email: string
): Record<string, unknown> {
  const db = getDb();
  const existing = db.prepare("SELECT * FROM users WHERE id = ?").get(id);
  if (existing) return existing as Record<string, unknown>;

  db.prepare("INSERT INTO users (id, name, email) VALUES (?, ?, ?)").run(
    id,
    name,
    email
  );
  return db.prepare("SELECT * FROM users WHERE id = ?").get(id) as Record<
    string,
    unknown
  >;
}

export function updateUserPreferences(
  userId: string,
  environments: string[],
  interests: Record<string, string[]>
) {
  const db = getDb();
  db.prepare(
    "UPDATE users SET environments = ?, interests = ? WHERE id = ?"
  ).run(JSON.stringify(environments), JSON.stringify(interests), userId);
}

export function saveItem(userId: string, itemId: string, itemData: string) {
  const db = getDb();
  db.prepare(
    "INSERT OR IGNORE INTO saved_items (user_id, item_id, item_data) VALUES (?, ?, ?)"
  ).run(userId, itemId, itemData);
}

export function getSavedItems(userId: string): Record<string, unknown>[] {
  const db = getDb();
  return db
    .prepare(
      "SELECT * FROM saved_items WHERE user_id = ? ORDER BY saved_at DESC"
    )
    .all(userId) as Record<string, unknown>[];
}
