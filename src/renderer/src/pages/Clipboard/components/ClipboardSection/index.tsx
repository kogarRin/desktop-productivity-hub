import type { ReactNode } from 'react'
import ClipboardItem from '@/pages/Clipboard/components/ClipboardItem'
import type { ClipboardEntry } from '@/pages/Clipboard/data'
import '@/pages/Clipboard/components/ClipboardSection/index.css'

interface ClipboardSectionProps {
    title: string;
    items: ClipboardEntry[];
    action?: ReactNode;
    pinned?: boolean;
}

function ClipboardSection({ title, items, action, pinned = false }: ClipboardSectionProps): React.JSX.Element {
    return (
        <section className="clip-column">
            <div className="clip-section-head">
                <h3>{title}</h3>
                {action}
            </div>
            <ul className="clip-list">
                {items.map((entry) => (
                    <ClipboardItem key={entry.key} entry={entry} pinned={pinned}/>
                ))}
            </ul>
        </section>
    )
}

export default ClipboardSection
