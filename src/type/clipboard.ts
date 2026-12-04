// type/clipboard.ts
// 剪贴板类型唯一定义处：主进程、preload、渲染进程统一从这里 import。
// 跨进程 IPC 的载荷与数据库行结构共用同一套类型，避免各进程重复声明。

export interface ClipboardChangePayload {
    text: string
    timestamp: number
}

/**
 * 剪贴板表的行结构（与数据库 clipboard_items 表一致）
 * 命名用 ClipboardRow ，避免与 DOM 全局的 ClipboardItem 接口混淆
 */
export interface ClipboardRow {
    id: number
    content: string
    is_pinned: boolean
    created_at: number
}

/** 新增剪贴板记录时的入参（id 由数据库自增生成） */
export type ClipboardRowInput = Omit<ClipboardRow, 'id'>
