/* 截图里的键盘 / 书签图标 antd 没有对应项，这里用内联 SVG 保持轮廓风格 */

export function KeyboardIcon(): React.JSX.Element {
    return (
        <svg
            className="clip-icon-keyboard"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            <rect x="2.5" y="6" width="19" height="12" rx="2.2"/>
            <path
                d="M6 9.5h.01M9.5 9.5h.01M13 9.5h.01M16.5 9.5h.01M6 12.5h.01M9.5 12.5h.01M13 12.5h.01M16.5 12.5h.01"/>
            <path d="M8 15.5h8"/>
        </svg>
    )
}

export function BookmarkIcon(): React.JSX.Element {
    return (
        <svg
            className="clip-icon-bookmark"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            <path d="M6 4.5h12a.5.5 0 0 1 .5.5v15l-6.5-4.2L5.5 20V5a.5.5 0 0 1 .5-.5Z"/>
        </svg>
    )
}
