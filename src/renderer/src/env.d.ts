/// <reference types="vite/client" />

import type {ClipboardChangePayload, ClipboardRow, ClipboardRowInput} from '@type/clipboard'

// preload 暴露给渲染进程的 API
// 类型定义见 src/type/clipboard.ts（跨进程共享）
declare global {
    interface Window {
        api: {
            onClipboardChange: (
                callback: (data: ClipboardChangePayload) => void
            ) => () => void;
            /** 读取最近的剪贴板记录 */
            getRecent: () => Promise<ClipboardRow[]>;
            /** 新增一条剪贴板记录 */
            insertRecent: (item: ClipboardRowInput) => Promise<ClipboardRow>;

            clearAllRecent: () => void
        };
    }
}
