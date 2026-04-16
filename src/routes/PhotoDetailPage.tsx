import { useParams, Link } from 'react-router-dom';
import { Card, Typography, Tag, Button, Space, Descriptions, Spin } from 'antd';
import { photos } from '../data/mockData';
import * as exifr from 'exifr';
import { useState, useEffect } from 'react';
import { PhotoProvider, PhotoView } from 'react-photo-view';
import 'react-photo-view/dist/react-photo-view.css';

const { Title, Text, Paragraph } = Typography;

const PhotoDetailPage: React.FC = () => {
  const { photoId } = useParams<{ photoId: string }>();
  const photo = photos.find(p => p.id === parseInt(photoId || '0'));
  const [exifData, setExifData] = useState<Record<string, string> | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (photo && photo.url.startsWith('/')) {
      // 对于本地图片，尝试读取真实的Exif信息
      const fetchExif = async () => {
        setLoading(true);
        try {
          // 使用exifr读取Exif信息
          const data = await exifr.parse(photo.url);
          
          // 构建Exif信息对象，确保所有值都是字符串
          let formattedExif: Record<string, string> = {};
          
          if (data) {
            // 相机型号
            if (data.Make && data.Model) {
              formattedExif['相机型号'] = `${data.Make} ${data.Model}`;
            } else if (data.Model) {
              formattedExif['相机型号'] = data.Model;
            } else {
              formattedExif['相机型号'] = '未知';
            }
            
            // 光圈
            if (data.FNumber) {
              formattedExif['光圈'] = `f/${data.FNumber}`;
            } else {
              formattedExif['光圈'] = '未知';
            }
            
            // 快门速度
            if (data.ExposureTime) {
              const exposureTime = data.ExposureTime;
              if (exposureTime < 1) {
                formattedExif['快门速度'] = `1/${Math.round(1/exposureTime)}s`;
              } else {
                formattedExif['快门速度'] = `${exposureTime}s`;
              }
            } else {
              formattedExif['快门速度'] = '未知';
            }
            
            // ISO
            if (data.ISO) {
              formattedExif['ISO'] = String(data.ISO);
            } else {
              formattedExif['ISO'] = '未知';
            }
            
            // 焦距
            if (data.FocalLength) {
              formattedExif['焦距'] = `${data.FocalLength}mm`;
            } else {
              formattedExif['焦距'] = '未知';
            }
            
            // 拍摄时间
            let dateTimeString = photo.createdAt;
            if (data.DateTimeOriginal) {
              dateTimeString = String(data.DateTimeOriginal);
            } else if (data.CreateDate) {
              dateTimeString = String(data.CreateDate);
            }
            
            // 格式化时间为年-月-日 时:分:秒 星期
            const date = new Date(dateTimeString);
            if (!isNaN(date.getTime())) {
              const year = date.getFullYear();
              const month = String(date.getMonth() + 1).padStart(2, '0');
              const day = String(date.getDate()).padStart(2, '0');
              const hours = String(date.getHours()).padStart(2, '0');
              const minutes = String(date.getMinutes()).padStart(2, '0');
              const seconds = String(date.getSeconds()).padStart(2, '0');
              const weekdays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
              const weekday = weekdays[date.getDay()];
              
              formattedExif['拍摄时间'] = `${year}-${month}-${day} ${hours}:${minutes}:${seconds} ${weekday}`;
            } else {
              formattedExif['拍摄时间'] = dateTimeString;
            }
            
            // 分辨率
            if (data.ImageWidth && data.ImageHeight) {
              formattedExif['分辨率'] = `${data.ImageWidth} x ${data.ImageHeight}`;
              // 计算图片尺寸（假设300dpi）
              const dpi = 300;
              const widthMm = (data.ImageWidth / dpi) * 25.4;
              const heightMm = (data.ImageHeight / dpi) * 25.4;
              formattedExif['图片尺寸'] = `${widthMm.toFixed(1)}mm x ${heightMm.toFixed(1)}mm`;
            }
            
            // 光圈值
            if (data.FocalLengthIn35mmFormat) {
              formattedExif['等效焦距'] = `${data.FocalLengthIn35mmFormat}mm`;
            }
          }
          
          // 如果没有读取到分辨率信息，尝试使用Image对象获取
          if (!formattedExif['分辨率']) {
            await new Promise<void>((resolve) => {
              const img = new Image();
              img.onload = () => {
                // 计算分辨率
                formattedExif['分辨率'] = `${img.naturalWidth} x ${img.naturalHeight}`;
                // 计算图片尺寸（假设300dpi）
                const dpi = 300;
                const widthMm = (img.naturalWidth / dpi) * 25.4;
                const heightMm = (img.naturalHeight / dpi) * 25.4;
                formattedExif['图片尺寸'] = `${widthMm.toFixed(1)}mm x ${heightMm.toFixed(1)}mm`;
                resolve();
              };
              img.onerror = () => {
                // 如果加载失败，使用模拟数据
                if (photo.exif) {
                  formattedExif = { ...photo.exif };
                }
                resolve();
              };
              img.src = photo.url;
            });
          }
          
          setExifData(formattedExif);
        } catch (error) {
          console.error('读取Exif信息失败:', error);
          // 出错时，尝试使用Image对象获取尺寸
          try {
            await new Promise<void>((resolve) => {
              const img = new Image();
              img.onload = () => {
                const formattedExif: Record<string, string> = photo.exif || {};
                // 计算分辨率
                formattedExif['分辨率'] = `${img.naturalWidth} x ${img.naturalHeight}`;
                // 计算图片尺寸（假设300dpi）
                const dpi = 300;
                const widthMm = (img.naturalWidth / dpi) * 25.4;
                const heightMm = (img.naturalHeight / dpi) * 25.4;
                formattedExif['图片尺寸'] = `${widthMm.toFixed(1)}mm x ${heightMm.toFixed(1)}mm`;
                setExifData(formattedExif);
                resolve();
              };
              img.onerror = () => {
                // 如果加载失败，使用模拟数据
                setExifData(photo.exif || null);
                resolve();
              };
              img.src = photo.url;
            });
          } catch (imgError) {
            console.error('获取图片尺寸失败:', imgError);
            // 最终使用模拟数据
            setExifData(photo.exif || null);
          }
        } finally {
          setLoading(false);
        }
      };
      
      fetchExif();
    } else {
      // 对于网络图片，使用模拟数据
      setExifData(photo?.exif || null);
    }
  }, [photo]);

  if (!photo) {
    return (
      <div style={{ padding: '20px' }}>
        <Title level={2}>照片不存在</Title>
        <Link to="/"><Button type="primary">返回画廊</Button></Link>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px' }}>
      <Link to="/"><Button type="primary" style={{ marginBottom: '20px' }}>
        返回画廊
      </Button></Link>
      
      <Card>
        <Card.Meta
          title={<Title level={3}>{String(photo.title)}</Title>}
          description={
            <>
              <Space style={{ marginBottom: '16px' }}>
                <Tag>{String(photo.category === 'nature' ? '自然' : '城市')}</Tag>
                <Text type="secondary">{String(photo.createdAt)}</Text>
              </Space>
              <Paragraph>{String(photo.description)}</Paragraph>
            </>
          }
        />
        <div style={{ marginTop: '20px' }}>
          <PhotoProvider>
            <PhotoView 
              src={photo.url} 
              alt={photo.title}
              maskClosable={true}
            >
              <img 
                alt={photo.title} 
                src={photo.url} 
                style={{ width: '100%', maxHeight: '500px', objectFit: 'contain', cursor: 'zoom-in' }} 
              />
            </PhotoView>
          </PhotoProvider>
          <div style={{ textAlign: 'center', marginTop: '8px', color: '#666' }}>
            点击图片查看大图
          </div>
        </div>
        
        {loading ? (
          <div style={{ marginTop: '20px', textAlign: 'center' }}>
            <Spin size="large" />
            <p style={{ marginTop: '10px' }}>正在读取Exif信息...</p>
          </div>
        ) : exifData && typeof exifData === 'object' && !Array.isArray(exifData) && Object.keys(exifData).length > 0 ? (
          <div style={{ marginTop: '20px' }}>
            <Title level={4}>Exif信息</Title>
            <Descriptions column={2} bordered>
              {Object.entries(exifData).map(([key, value]) => (
                <Descriptions.Item key={key} label={key}>
                  {String(value)}
                </Descriptions.Item>
              ))}
            </Descriptions>
          </div>
        ) : null}
      </Card>


    </div>
  );
};

export default PhotoDetailPage;
