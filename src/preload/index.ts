import {contextBridge, ipcRenderer} from 'electron'
import {electronAPI, ElectronAPI} from '@electron-toolkit/preload'
import {ClipboardChangePayload, ClipboardRow, ClipboardRowInput} from '../type/clipboard'

declare global {
    interface Window {
        electron: ElectronAPI
        api: unknown
    }
}

// Custom APIs for renderer


const api = {
    onClipboardChange: (callback: (data: ClipboardChangePayload) => void): (() => void) => {
        const listener = (_event: Electron.IpcRendererEvent, data: ClipboardChangePayload): void => {
            callback(data)
        }

        ipcRenderer.on('clipboard:change', listener)

        return () => {
            ipcRenderer.removeListener(
                'clipboard:change',
                listener
            )
        }
    },

    /** 读取最近的剪贴板记录 */
    getRecent: (): Promise<ClipboardRow[]> => ipcRenderer.invoke('clipboard:get-recent'),

    /** 新增一条剪贴板记录 */
    insertRecent: (item: ClipboardRowInput): Promise<ClipboardRow> =>
        ipcRenderer.invoke('clipboard:insert-recent', item)
}

if (process.contextIsolated) {
    try {
        contextBridge.exposeInMainWorld('electron', electronAPI)
        contextBridge.exposeInMainWorld('api', api)
    } catch (error) {
        console.error(error)
    }
} else {
    window.electron = electronAPI
    window.api = api
}
