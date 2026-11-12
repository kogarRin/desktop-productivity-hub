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
        if (typeof item?.content !== 'string' || typeof item?.created_at !== 'number') {
            throw new Error('clipboard:insert-recent 参数不合法')
        }
        return repo.insertRecent({
            content: item.content,
            is_pinned: item.is_pinned ?? 0,
            created_at: item.created_at
        })
    })
}
