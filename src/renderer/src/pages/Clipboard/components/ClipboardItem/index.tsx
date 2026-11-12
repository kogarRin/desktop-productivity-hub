import { PushpinFilled, PushpinOutlined } from '@ant-design/icons'
import type { ClipboardEntry } from '@/pages/Clipboard/data'
import '@/pages/Clipboard/components/ClipboardItem/index.css'

interface ClipboardItemProps {
    entry: ClipboardEntry;
    pinned?: boolean;
}

function ClipboardItem({ entry, pinned = false }: ClipboardItemProps): React.JSX.Element {
    return (
        <li className="clip-item">
            <div className="clip-item-head">
                <span className={`clip-tag${pinned ? ' is-pinned' : ''}`}>
                    {pinned ? '已固定' : '文本'}
                </span>
                {pinned ? (
                    <PushpinFilled className="clip-item-pin is-pinned"/>
                ) : (
                    <PushpinOutlined className="clip-item-pin"/>
                )}
            </div>
            <p className="clip-item-content">{entry.content}</p>
            <p className="clip-item-meta">{pinned ? '已固定项目' : entry.time}</p>
        </li>
    )
}

export default ClipboardItem
