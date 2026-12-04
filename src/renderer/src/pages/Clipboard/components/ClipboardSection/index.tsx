import type {CSSProperties, ReactNode} from 'react'
import ClipboardItem from '@/pages/Clipboard/components/ClipboardItem'
import '@/pages/Clipboard/components/ClipboardSection/index.css'
import {ClipboardRow} from "@type/clipboard";

interface ClipboardSectionProps {
    title: string;
    items: ClipboardRow[];
    action?: ReactNode;
    pinned?: boolean;
    /** 列表内一屏可见的条目数，超出的条目在列表内滚动查看 */
    visibleCount?: number;
}

function ClipboardSection({
                              title,
                              items,
                              action,
                              pinned = false,
                              visibleCount = 3
                          }: ClipboardSectionProps): React.JSX.Element {
    // 头部（标题 / clear 等操作）不参与滚动；列表高度由样式按「可见条数」算出，
    // 可见条数通过 CSS 变量传给 index.css，避免在样式里写死。
    const listStyle = {'--clip-visible-items': Math.max(1, Math.floor(visibleCount))} as CSSProperties

    return (
        <section className="clip-column">
            <div className="clip-section-head">
                <h3>{title}</h3>
                {action}
            </div>
            {/* 列表内部滚动：只露出 visibleCount 条卡片，其余滚轮 / 拖动滚动条查看；
                空列表不占 Tab 焦点位。 */}
            <ul
                className="clip-list"
                style={listStyle}
                aria-label={`${title}列表`}
                tabIndex={items.length > 0 ? 0 : undefined}
            >
                {items.map((entry) => (
                    <ClipboardItem key={entry.id} entry={entry} pinned={pinned}/>
                ))}
            </ul>
        </section>
    )
}

export default ClipboardSection
