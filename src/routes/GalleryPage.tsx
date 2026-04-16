import { useState, useEffect, useContext } from 'react';
import { Card, Row, Col, Typography, Space, Tag, Skeleton, Image, ConfigProvider } from 'antd';
import { Link } from 'react-router-dom';
import { photos, categories } from '../data/mockData';
import type { Photo } from '../types';

const { Title, Text } = Typography;

// 图片加载组件
const LazyImage: React.FC<{ src: string; alt: string; style?: React.CSSProperties }> = ({ src, alt, style }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // 检测系统主题
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = () => {
      setIsDarkMode(mediaQuery.matches);
    };
    handleChange();
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return (
    <div style={{ position: 'relative', ...style }}>
      {loading && (
        <div style={{ 
          position: 'absolute', 
          top: 0, 
          left: 0, 
          right: 0, 
          bottom: 0, 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          backgroundColor: isDarkMode ? '#2a2a2a' : '#f0f0f0'
        }}>
          <Skeleton active paragraph={{ rows: 4 }} />
        </div>
      )}
      <Image
        src={src}
        alt={alt}
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        onLoad={() => setLoading(false)}
        onError={() => {
          setLoading(false);
          setError(true);
        }}
      />
      {error && (
        <div style={{ 
          position: 'absolute', 
          top: 0, 
          left: 0, 
          right: 0, 
          bottom: 0, 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          backgroundColor: isDarkMode ? '#2a2a2a' : '#f0f0f0',
          color: isDarkMode ? '#a0a0a0' : '#999'
        }}>
          图片加载失败
        </div>
      )}
    </div>
  );
};

const GalleryPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [visiblePhotos, setVisiblePhotos] = useState<Photo[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);

  // 过滤照片
  const filteredPhotos = selectedCategory === 'all' 
    ? photos 
    : photos.filter(photo => photo.category === selectedCategory);

  // 初始化加载和分类切换时重置
  useEffect(() => {
    setLoading(true);
    // 初始加载6张照片
    const initialPhotos = filteredPhotos.slice(0, 6);
    setVisiblePhotos(initialPhotos);
    
    // 模拟加载延迟，实际项目中可以根据API响应时间调整
    setTimeout(() => {
      setLoading(false);
    }, 500);
  }, [selectedCategory]);

  // 实现无限滚动加载
  useEffect(() => {
    const handleScroll = () => {
      // 当已经在加载更多或没有更多照片时，不触发
      if (loadingMore || visiblePhotos.length >= filteredPhotos.length) return;

      // 计算滚动位置
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const scrollHeight = document.documentElement.scrollHeight;
      const clientHeight = document.documentElement.clientHeight;

      // 当滚动到距离底部200px时触发加载
      if (scrollTop + clientHeight >= scrollHeight - 200) {
        console.log('滚动到底部，触发加载更多');
        setLoadingMore(true);

        // 模拟加载延迟
        setTimeout(() => {
          setVisiblePhotos(prev => {
            const nextPhotos = filteredPhotos.slice(
              prev.length, 
              prev.length + 3
            );
            console.log('加载的照片:', nextPhotos);
            return [...prev, ...nextPhotos];
          });
          setLoadingMore(false);
        }, 500);
      }
    };

    // 添加滚动事件监听器
    window.addEventListener('scroll', handleScroll);

    // 清理函数
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [filteredPhotos, loadingMore]);

  return (
    <div style={{ padding: '20px' }}>
      <Title level={2}>照片画廊</Title>
      
      <Space style={{ marginBottom: '20px' }}>
        {categories.map(category => (
          <Tag 
            key={category.id}
            color={selectedCategory === category.id ? 'blue' : 'default'}
            onClick={() => setSelectedCategory(category.id)}
            style={{ cursor: 'pointer', padding: '0 16px', height: '32px', lineHeight: '32px' }}
          >
            {category.name} ({category.count})
          </Tag>
        ))}
      </Space>

      {loading ? (
        <Row gutter={[16, 16]}>
          {[...Array(6)].map((_, index) => (
            <Col span={8} key={index}>
              <Card>
                <Skeleton active paragraph={{ rows: 2 }}>
                  <Skeleton.Image style={{ height: '200px' }} />
                </Skeleton>
              </Card>
            </Col>
          ))}
        </Row>
      ) : (
        <>
          <Row gutter={[16, 16]}>
            {visiblePhotos.map((photo: Photo) => (
              <Col span={8} key={photo.id}>
                <Link to={`/photo/${photo.id}`} style={{ textDecoration: 'none' }}>
                  <Card
                    hoverable
                    cover={
                      <div style={{ height: '200px', overflow: 'hidden' }}>
                        <LazyImage 
                          src={photo.url} 
                          alt={photo.title} 
                          style={{ height: '100%' }}
                        />
                      </div>
                    }
                  >
                    <Card.Meta
                      title={photo.title}
                      description={
                        <>
                          <Text ellipsis>{photo.description}</Text>
                          <div style={{ marginTop: '8px' }}>
                            <Tag>{photo.category === 'nature' ? '自然' : '城市'}</Tag>
                          </div>
                        </>
                      }
                    />
                  </Card>
                </Link>
              </Col>
            ))}
          </Row>
          
          {/* 加载更多状态 */}
          {visiblePhotos.length < filteredPhotos.length && (
            <div style={{ 
              textAlign: 'center', 
              padding: '20px',
              marginTop: '20px'
            }}>
              {loadingMore ? (
                <Skeleton active paragraph={{ rows: 1 }} />
              ) : (
                <div>滚动加载更多</div>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default GalleryPage;
