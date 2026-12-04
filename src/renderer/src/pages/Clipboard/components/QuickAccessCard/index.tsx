import { KeyboardIcon } from '@/pages/Clipboard/components/icons'
import '@/pages/Clipboard/components/QuickAccessCard/index.css'

function QuickAccessCard(): React.JSX.Element {
    return (
        <section className="clip-card clip-quick">
            <div className="clip-quick-head">
                <h3 className="clip-quick-title">快速访问</h3>
                <KeyboardIcon/>
            </div>
            <p className="clip-quick-desc">全局快捷键 · 打开剪贴板弹窗</p>

            <div className="clip-shortcut-row">
                <div className="clip-keys">
                    <kbd className="clip-key">Ctrl</kbd>
                    <kbd className="clip-key">Shift</kbd>
                    <kbd className="clip-key">V</kbd>
                </div>
                <span className="clip-badge">已启用</span>
            </div>

            <div className="clip-quick-actions">
                <button type="button" className="clip-btn">更改快捷键</button>
            </div>
        </section>
    )
}

export default QuickAccessCard
