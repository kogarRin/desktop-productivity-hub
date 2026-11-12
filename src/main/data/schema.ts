// schema.ts
import { getDatabase } from './connection'

export function initializeSchema() {
    const db = getDatabase()

    db.exec(`
        CREATE TABLE IF NOT EXISTS clipboard_items (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          content TEXT NOT NULL,
          is_pinned INTEGER DEFAULT 0,
          created_at INTEGER NOT NULL
        );
    
  `)
}