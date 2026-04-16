import { Layout, Menu, Button, ConfigProvider } from 'antd';
import { Outlet, Link } from 'react-router-dom';
import { categories } from './data/mockData';
import { useState, useEffect } from 'react';
import { MoonOutlined, SunOutlined } from '@ant-design/icons';

// 添加全局样式
const style = document.createElement('style');
style.textContent = `
  .custom-menu .ant-menu-item-selected {
    background-color: transparent !important;
    font-weight: bold !important;
  }
  
  .custom-menu.dark .ant-menu-item-selected {
    border-bottom: 2px solid #ffffff !important;
  }
  
  .custom-menu.light .ant-menu-item-selected {
    border-bottom: 2px solid #1890ff !important;
  }
  
  .custom-menu .ant-menu-item {
    background-color: transparent !important;
  }
`;
document.head.appendChild(style);

const { Header, Content } = Layout;

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <ConfigProvider
      theme={{
        token: {
          colorScheme: isDarkMode ? 'dark' : 'light',
          // 浅色主题
          ...(!isDarkMode ? {
            colorBgLayout: '#f5f5f5',
            colorTextBase: '#333333',
            colorTextSecondary: '#666666',
            colorBgContainer: '#ffffff',
          } : {
            // 深色主题
            colorBgLayout: '#141414',
            colorTextBase: '#f0f0f0',
            colorTextSecondary: '#a0a0a0',
            colorBgContainer: '#1f1f1f',
          }),
        },
      }}
    >
      <Layout style={{ minHeight: '100vh', backgroundColor: isDarkMode ? '#141414' : '#f5f5f5' }}>
        <Header style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between',
          backgroundColor: isDarkMode ? '#1f1f1f' : '#ffffff',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{ 
              color: isDarkMode ? '#f0f0f0' : '#333333', 
              fontSize: '18px', 
              fontWeight: 'bold', 
              marginRight: '30px'
            }}>
              照片画廊
            </div>
            <Menu
              theme={isDarkMode ? 'dark' : 'light'}
              mode="horizontal"
              defaultSelectedKeys={['/']}
              items={[
                {
                  key: '/',
                  label: <Link to="/" style={{ color: isDarkMode ? '#f0f0f0' : '#333333' }}>首页</Link>,
                },
                ...categories.map(category => ({
                  key: `/category/${category.id}`,
                  label: <Link to={`/category/${category.id}`} style={{ color: isDarkMode ? '#f0f0f0' : '#333333' }}>{category.name}</Link>,
                })),
              ]}
              className={`custom-menu ${isDarkMode ? 'dark' : 'light'}`}
            />
          </div>
          <Button
            type="text"
            icon={isDarkMode ? <SunOutlined /> : <MoonOutlined />}
            onClick={toggleTheme}
            style={{ color: isDarkMode ? '#f0f0f0' : '#333333' }}
          />
        </Header>
        <Content style={{ 
          padding: '20px',
          minHeight: 'calc(100vh - 64px)',
          backgroundColor: isDarkMode ? '#141414' : '#f5f5f5',
        }}>
          <Outlet />
        </Content>
      </Layout>
    </ConfigProvider>
  );
}

export default App;
