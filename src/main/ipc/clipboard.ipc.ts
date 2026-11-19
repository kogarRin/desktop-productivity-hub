// clipboard.ipc.ts

import {ipcMain} from 'electron'
import {ClipboardRepository} from '../data/repositories/clipboard.repository'
import {ClipboardRowInput} from '../../type/clipboard'

/**
 * 注册剪贴板相关的 IPC 通道
 */
export function registerClipboardIpc(repo: ClipboardRepository): void {
    ipcMain.handle('clipboard:get-recent', () => repo.getRecent())

    ipcMain.handle('clipboard:insert-recent', (_event, item: ClipboardRowInput) => {
        // 渲染进程传来的数据不可信任，做最小类型校验
        // created_at 是毫秒时间戳（SQLite INTEGER），必须是有限数字
        if (
            typeof item?.content !== 'string' ||
            typeof item?.created_at !== 'number' ||
            !Number.isFinite(item.created_at) ||
            (item.is_pinned !== undefined && typeof item.is_pinned !== 'boolean')
        ) {
            throw new Error('clipboard:insert-recent 参数不合法')
        }
        return repo.insertRecent({
            content: item.content,
            is_pinned: item.is_pinned ?? false,
            created_at: item.created_at
        })
    })

    ipcMain.handle('clipboard:clear-all-recent', () => repo.clearAll())
}
