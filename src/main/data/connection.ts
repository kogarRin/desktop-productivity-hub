// connection.ts
import Database from 'better-sqlite3'
import BetterSqlite3 from 'better-sqlite3'
import path from 'node:path'
import {app} from 'electron'

let db: Database.Database | null = null

export function getDatabase(): BetterSqlite3.Database {
    if (db) return db

    const dbPath = path.join(
        app.getPath('userData'),
        'desktop-hub.db'
    )

    db = new Database(dbPath)

    // 开启外键约束
    db.pragma('foreign_keys = ON')

    return db
}