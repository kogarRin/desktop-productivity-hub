import { PushpinFilled, PushpinOutlined } from '@ant-design/icons'
import '@/pages/Clipboard/components/ClipboardItem/index.css'
import {ClipboardRow} from "@type/clipboard";

interface ClipboardItemProps {
    entry: ClipboardRow;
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
            <p className="clip-item-meta">{pinned ? '已固定项目' : entry.created_at}</p>
        </li>
    )
}

export default ClipboardItem
