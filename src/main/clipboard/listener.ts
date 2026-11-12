import { clipboard, BrowserWindow } from 'electron'

let lastText = ''

let timer: NodeJS.Timeout | null = null

/**
 * 启用Windows剪切板监听
 */
export function startClipboardMonitor() {

    if (timer) return

    timer = setInterval(async () => {

        const currentText = await clipboard.readText()

        if (currentText !== lastText) {
            lastText = currentText
            BrowserWindow.getAllWindows().forEach(win => {
                win.webContents.send('clipboard:change', {
                    text: currentText,
                    timestamp: Date.now()
                })
            })

        }

    }, 500)
}

export function stopClipboardMonitor() {

    // 清除剪切板的监听
    if (timer) {
        clearInterval(timer)
        timer = null
    }
}