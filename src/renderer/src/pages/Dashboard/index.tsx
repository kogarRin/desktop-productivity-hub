import {useRef, useState} from 'react'
import {
    DownOutlined,
    SearchOutlined,
    SettingOutlined,
    SnippetsOutlined,
    ThunderboltOutlined,
} from '@ant-design/icons'
import '@/pages/Dashboard/index.css'

// Mock 数据：接入 Clipboard / Launcher 服务后替换
const tools = [
    {
        key: 'clipboard',
        icon: <SnippetsOutlined/>,
        tone: 'blue',
        title: '剪贴板',
        desc: '历史记录与已保存片段',
        meta: '12 条记录',
        metaLink: false,
    },
    {
        key: 'launcher',
        icon: <ThunderboltOutlined/>,
        tone: 'amber',
        title: '快速启动',
        desc: '应用与自定义命令',
        meta: '打开启动器 →',
        metaLink: true,
    },
]

const activities = [
    {
        key: 'act-1',
        icon: <SnippetsOutlined/>,
        tone: 'blue',
        text: '复制了 “npm run dev” 到剪贴板',
        time: '2 分钟前',
    },
    {
        key: 'act-2',
        icon: <ThunderboltOutlined/>,
        tone: 'amber',
        text: '启动了 Visual Studio Code',
        time: '12 分钟前',
    },
    {
        key: 'act-3',
        icon: <SnippetsOutlined/>,
        tone: 'blue',
        text: '收藏了代码片段 “AWS CLI login”',
        time: '1 小时前',
    },
    {
        key: 'act-4',
        icon: <SettingOutlined/>,
        tone: 'gray',
        text: '修改了主题设置',
        time: '3 小时前',
    },
] as const

function Dashboard(): React.JSX.Element {
    const [keyword, setKeyword] = useState('')
    const pageRef = useRef<HTMLDivElement>(null)

    const hour = new Date().getHours()
    const greeting = () => {
        if (hour >= 0 && hour < 6) return '夜深了';
        else if (hour >= 6 && hour < 12) return '早上好';
        else if (hour >= 12 && hour < 18) return '下午好'
        else return '晚上好';
    }

    // 页面滚动容器是 MainLayout 的 .app-content
    const scrollDown = (): void => {
        const scroller = pageRef.current?.closest<HTMLElement>('.app-content')
        if (scroller) {
            scroller.scrollBy({top: scroller.clientHeight * 0.8, behavior: 'smooth'})
        }
    }

    return (
        <div className="dashboard-page" ref={pageRef}>
            {/* 顶部标题行 */}

            {/* 问候语 */}
            <h1 className="dash-greeting">{greeting()}</h1>

            {/* 快速启动卡片 */}
            <section className="dash-card dash-launcher">
                <div className="dash-launcher-head">
                    <div style={{display: 'flex', gap: 10}}>
                        <SearchOutlined className="dash-launcher-icon"/>
                        <span className="dash-launcher-name">启用查找</span>
                    </div>
                </div>
                <p className="dash-launcher-desc">查找添加的文件目录与命令</p>
                <div className="dash-search">
                    <SearchOutlined className="dash-search-icon"/>
                    <input
                        value={keyword}
                        onChange={(e) => setKeyword(e.target.value)}
                        placeholder="搜索任何内容…"
                        aria-label="搜索"
                    />
                </div>
            </section>

            {/* 我的工具 */}
            <section className="dash-section">
                <div className="dash-section-head">
                    <h3>我的工具</h3>
                    <button type="button" className="dash-link">
                        查看全部
                    </button>
                </div>
                <div className="dash-tool-grid">
                    {tools.map((tool) => (
                        <div className="dash-card dash-tool-card" key={tool.key}>
                            <span className={`dash-tool-icon tone-${tool.tone}`}>{tool.icon}</span>
                            <h4 className="dash-tool-name">{tool.title}</h4>
                            <p className="dash-tool-desc">{tool.desc}</p>
                            <p className={`dash-tool-meta${tool.metaLink ? ' is-link' : ''}`}>
                                {tool.meta}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* 最近活动 */}
            <section className="dash-card dash-activity">
                <h3 className="dash-activity-title">最近活动</h3>
                <ul className="dash-activity-list">
                    {activities.map((item) => (
                        <li className="dash-activity-item" key={item.key}>
                            <span className={`dash-act-icon tone-${item.tone}`}>{item.icon}</span>
                            <span className="dash-act-text">{item.text}</span>
                            <span className="dash-act-time">{item.time}</span>
                        </li>
                    ))}
                </ul>
            </section>

            {/* 底部悬浮下滚按钮 */}
            <button
                type="button"
                className="dash-scroll-btn"
                aria-label="向下滚动"
                onClick={scrollDown}
            >
                <DownOutlined/>
            </button>
        </div>
    )
}

export default Dashboard
