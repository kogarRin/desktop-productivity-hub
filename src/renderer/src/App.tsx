import {ConfigProvider, theme} from 'antd';
import zhCN from 'antd/locale/zh_CN';
import MainLayout from '@/layouts/MainLayout';
import Dashboard from '@/pages/Dashboard';
import { HashRouter, Routes, Route } from 'react-router-dom'
import Clipboard from "@/pages/Clipboard";
import Launcher from "@/pages/Launcher";
import Settings from "@/pages/Settings";

function App() {
    return (
        <ConfigProvider
            locale={zhCN}
            theme={{
                algorithm: theme.darkAlgorithm,
                token: {
                    colorPrimary: '#3B82F6',
                    colorBgBase: '#171A21',
                    colorBgContainer: '#20242D',
                    colorText: '#E5E7EB',
                    colorTextSecondary: '#9CA3AF',
                    borderRadius: 10,
                    fontFamily:
                        '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                },
            }}
        >
            <HashRouter>
                <MainLayout>
                    <Routes>
                        <Route path="/" element={<Dashboard/>}/>
                        <Route path="/launcher" element={<Launcher/>}/>
                        <Route path="/clipboard" element={<Clipboard/>}/>
                        <Route path="/settings" element={<Settings/>}/>
                    </Routes>
                </MainLayout>
            </HashRouter>
        </ConfigProvider>
    );
}

export default App;
