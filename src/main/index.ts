import {app, shell, BrowserWindow} from 'electron'
import {join} from 'path'
import {electronApp, is, optimizer} from '@electron-toolkit/utils'
import {startClipboardMonitor, stopClipboardMonitor} from './clipboard/listener'
import {initializeDatabase, closeDatabase} from './data'
import {getDatabase} from './data/connection'
import {ClipboardRepository} from './data/repositories/clipboard.repository'
import {registerClipboardIpc} from './ipc/clipboard.ipc'

async function createWindow(): Promise<void> {
    const mainWindow = new BrowserWindow({
        width: 960,
        height: 720,
        show: false,
        autoHideMenuBar: true,
        title: 'Desktop Productivity Hub',
        webPreferences: {
            preload: join(__dirname, '../preload/index.js'),
            sandbox: false
        }
    })

    mainWindow.on('ready-to-show', () => {
        mainWindow.show()
    })

    mainWindow.webContents.setWindowOpenHandler((details) => {
        shell.openExternal(details.url)
        return {action: 'deny'}
    })

    if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
        await mainWindow.loadURL(process.env['ELECTRON_RENDERER_URL'])
    } else {
        await mainWindow.loadFile(join(__dirname, '../renderer/index.html'))
    }
}

app.whenReady().then(() => {
    electronApp.setAppUserModelId('com.kogarrin.desktop-productivity-hub')

    /**
     * database part
     */
    initializeDatabase()

    /**
     * IPC part：注册剪贴板通道，须在窗口创建前完成
     */
    registerClipboardIpc(new ClipboardRepository(getDatabase()))

    app.on('browser-window-created', (_, window) => {
        optimizer.watchWindowShortcuts(window)
    })

    createWindow()

    /**
     * clipboard part
     */
    startClipboardMonitor()

    app.on('activate', () => {
        // On macOS it's common to re-create a window in the app when the
        // dock icon is clicked and there are no other windows open.
        if (BrowserWindow.getAllWindows().length === 0) createWindow()
    })

})

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit()
    }
})

app.on('will-quit', () => {
    stopClipboardMonitor()
    closeDatabase()
})
