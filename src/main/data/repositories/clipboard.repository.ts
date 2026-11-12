// clipboard.repository.ts

import BetterSqlite3 from "better-sqlite3";
import {ClipboardRow, ClipboardRowInput} from '../../../type/clipboard'

export class ClipboardRepository {
    private db: BetterSqlite3.Database

    public limit = 10

    constructor(db: BetterSqlite3.Database) {
        this.db = db
    }

    /**
     * 按添加时间倒序返回最近的十条剪贴板记录
     */
    getRecent(): ClipboardRow[] {
        return this.db.
            prepare('SELECT * FROM clipboard_items ORDER BY created_at DESC, id DESC LIMIT ?')
            .all(this.limit) as ClipboardRow[]
    }

    /**
     * 清空全部剪贴板记录
     */
    clearAll(): void {
        this.db.prepare('DELETE FROM clipboard_items').run()
    }

    /**
     * 新增一条剪贴板记录，返回包含自增 id 的完整行
     */
    insertRecent(item: ClipboardRowInput): ClipboardRow {
        const info = this.db
            .prepare('INSERT INTO clipboard_items (content, is_pinned, created_at) VALUES (?, ?, ?)')
            .run(item.content, item.is_pinned, item.created_at)

        return {...item, id: Number(info.lastInsertRowid)}
    }
}
