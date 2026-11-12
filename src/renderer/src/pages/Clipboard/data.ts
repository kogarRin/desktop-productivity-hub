// Mock 数据：接入剪贴板服务后替换
export interface ClipboardEntry {
    key: string;
    content: string;
    time?: string;
}

export const recentItems: ClipboardEntry[] = [
    { key: 'recent-1', content: 'https://github.com/', time: '刚刚' },
    { key: 'recent-2', content: 'npm install react-router-dom', time: '2 分钟前' },
    { key: 'recent-3', content: 'SELECT * FROM student;', time: '5 分钟前' },
];

export const pinnedItems: ClipboardEntry[] = [
    { key: 'pinned-1', content: '常用邮箱地址：example@mail.com' },
    { key: 'pinned-2', content: '常用代码片段' },
];
