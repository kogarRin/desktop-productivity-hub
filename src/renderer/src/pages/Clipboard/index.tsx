import {useEffect, useRef, useState} from 'react'
import QuickAccessCard from '@/pages/Clipboard/components/QuickAccessCard'
import ClipboardSection from '@/pages/Clipboard/components/ClipboardSection'
import {BookmarkIcon} from '@/pages/Clipboard/components/icons'
import {RECENT_LIMIT} from '@type/clipboard'
import type {ClipboardChangePayload, ClipboardRow} from '@type/clipboard'
import '@/pages/Clipboard/index.css'

function Clipboard(): React.JSX.Element {
    const pageRef = useRef<HTMLDivElement>(null)
    const [recentItems, setRecentItems] = useState<ClipboardRow[]>([]);
    const [latestText, setLatestText] = useState('')

    async function clear(){
        setLatestText("")
        setRecentItems([])
        return await window.api.clearAllRecent()
    }

    useEffect(() => {
        window.api.getRecent().then((data) => setRecentItems(data))

        return window.api.onClipboardChange(async (data: ClipboardChangePayload) => {
            setLatestText(data.text)
            try {
                const row = await window.api.insertRecent({
                    content: data.text,
                    is_pinned: false,
                    created_at: data.timestamp
                })
                // 直接把新行塞进列表，省一次往返
                setRecentItems((prev) => [row, ...prev].slice(0, RECENT_LIMIT))
            } catch (err) {
                console.error('保存剪贴板记录失败', err)
            }
        })
    }, [])

    useEffect(() => {

    }, [recentItems]);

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
                        <button type="button" className="clip-view-all" onClick={async ()=>{await clear()}}>
                            clear
                        </button>
                    )}
                />
                <ClipboardSection
                    title="已固定"
                    items={[]}
                    action={<BookmarkIcon/>}
                    pinned
                />
            </div>

            {/* 页脚 */}
            <footer className="clip-footer">
            </footer>

        </div>
    )
}

export default Clipboard
