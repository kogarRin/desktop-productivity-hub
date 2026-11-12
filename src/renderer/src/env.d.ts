/// <reference types="vite/client" />

// preload 暴露给渲染进程的 API（TS 7 下独立 .d.ts 里的 declare global 不生效，
// 这里用顶层声明扩展全局作用域）
interface ClipboardChangePayload {
    text: string;
    timestamp: number;
}

interface Window {
    api: {
        onClipboardChange: (
            callback: (data: ClipboardChangePayload) => void
        ) => () => void;
    };
}
