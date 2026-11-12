import {useEffect, useRef, useState} from 'react'
import {DownOutlined} from '@ant-design/icons'
import QuickAccessCard from '@/pages/Clipboard/components/QuickAccessCard'
import ClipboardSection from '@/pages/Clipboard/components/ClipboardSection'
import {BookmarkIcon} from '@/pages/Clipboard/components/icons'
import {pinnedItems, recentItems} from '@/pages/Clipboard/data'
import type {ClipboardChangePayload} from '@type/clipboard'
import '@/pages/Clipboard/index.css'

function Clipboard(): React.JSX.Element {
    const pageRef = useRef<HTMLDivElement>(null)

    // 页面滚动容器是 MainLayout 的 .app-content
    const scrollDown = (): void => {
        const scroller = pageRef.current?.closest<HTMLElement>('.app-content')
        if (scroller) {
            scroller.scrollBy({top: scroller.clientHeight * 0.8, behavior: 'smooth'})
        }
    }

    const [latestText, setLatestText] = useState('')

    useEffect(() => {
        // 浏览器预览等没有 preload 的环境下跳过订阅
        if (!window.api?.onClipboardChange) return

        return window.api.onClipboardChange(
            (data: ClipboardChangePayload) => {
                setLatestText(data.text)
            }
        )
    }, [])


    return (
        <div className="clipboard-page" ref={pageRef}>
            {/* 页头 */}
            {/*<header className="clip-header">*/}
            {/*    <div>*/}
            {/*        <h1 className="clip-title">剪贴板</h1>*/}
            {/*        <p className="clip-subtitle">管理你的剪贴板历史与固定项目。</p>*/}
            {/*    </div>*/}
            {/*    <span className="clip-badge">已激活</span>*/}
            {/*</header>*/}
            <div>
                latest: {latestText}
            </div>

            <QuickAccessCard/>

            {/* 最近 / 已固定 双栏 */}
            <div className="clip-columns">
                <ClipboardSection
                    title="最近"
                    items={recentItems}
                    action={(
                        <button type="button" className="clip-view-all">
                            查看全部 →
                        </button>
                    )}
                />
                <ClipboardSection
                    title="已固定"
                    items={pinnedItems}
                    action={<BookmarkIcon/>}
                    pinned
                />
            </div>

            {/* 页脚 */}
            <footer className="clip-footer">
                <span>本地剪贴板存储</span>
                <span>隐私已保护</span>
            </footer>

            {/* 底部悬浮下滚按钮 */}
            <button
                type="button"
                className="clip-scroll-btn"
                aria-label="向下滚动"
                onClick={scrollDown}
            >
                <DownOutlined/>
            </button>
        </div>
    )
}

export default Clipboard
