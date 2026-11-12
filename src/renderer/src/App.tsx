import {ConfigProvider, theme} from 'antd';
import zhCN from 'antd/locale/zh_CN';
import MainLayout from '@/layouts/MainLayout';
import Dashboard from '@/pages/Dashboard';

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
            <MainLayout>
                <Dashboard/>
            </MainLayout>
        </ConfigProvider>
    );
}

export default App;
