import type { ReactNode } from 'react'
import type { MenuProps } from 'antd'
import { Layout, Menu } from 'antd'
import { useLocation, useNavigate } from 'react-router-dom'
import {
    AppstoreOutlined,
    SearchOutlined,
    SnippetsOutlined,
    SettingOutlined,
} from '@ant-design/icons';
import '@/layouts/MainLayout/index.css';

const { Header, Sider, Content } = Layout;

interface MainLayoutProps {
    children: ReactNode;
}

// key 与路由路径一致，Menu 选中项由当前 pathname 推导
const menuItems: MenuProps['items'] = [
    {
        type: 'group',
        label: 'WORKSPACE',
        children: [
            { key: '/', icon: <AppstoreOutlined />, label: '首页' },
            { key: '/launcher', icon: <SearchOutlined />, label: '快速启动' },
            { key: '/clipboard', icon: <SnippetsOutlined />, label: '剪贴板' },
        ],
    },
    {
        type: 'group',
        label: 'PREFERENCES',
        children: [
            { key: '/settings', icon: <SettingOutlined />, label: '设置' },
        ],
    },
];

function MainLayout({ children }: MainLayoutProps) {
    const navigate = useNavigate()
    const { pathname } = useLocation()

    const handleMenuClick: MenuProps['onClick'] = ({ key }) => {
        if (key !== pathname) navigate(key)
    }

    return (
        <Layout className="main-layout">
            {/* 顶部标题栏（无边框窗口拖拽区） */}
            <Header className="app-header" style={{ height: 48, lineHeight: '48px', padding: '0 16px' }}>
                <div className="brand">
                    <div className="brand-icon">
                        <AppstoreOutlined />
                    </div>
                    <span>Productivity Hub</span>
                </div>
            </Header>

            <Layout className="app-body">
                {/* 左侧导航 */}
                <Sider width={190} className="app-sider">
                    <div className="sider-inner">
                        <Menu
                            className="app-menu"
                            mode="inline"
                            items={menuItems}
                            selectedKeys={[pathname]}
                            onClick={handleMenuClick}
                        />
                        <div className="sidebar-footer">Version 1.0.0</div>
                    </div>
                </Sider>

                {/* 页面内容 */}
                <Content className="app-content">{children}</Content>
            </Layout>
        </Layout>
    );
};

export default MainLayout;
