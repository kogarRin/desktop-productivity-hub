import {contextBridge, ipcRenderer} from 'electron'
import {electronAPI, ElectronAPI} from '@electron-toolkit/preload'

declare global {
    interface Window {
        electron: ElectronAPI
        api: unknown
    }
}

// Custom APIs for renderer
interface ClipboardChangePayload {
    text: string
    timestamp: number
}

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
    }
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
