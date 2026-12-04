// database/index.ts
import { getDatabase } from './connection'
import { initializeSchema } from './schema'

export function initializeDatabase() {
    getDatabase()
    initializeSchema()
}

export function closeDatabase() {
    const db = getDatabase()

    db.close()
}