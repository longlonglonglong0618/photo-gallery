import { useParams } from 'react-router-dom';
import { Card, Row, Col, Typography, Tag } from 'antd';
import { Link } from 'react-router-dom';
import { photos, categories } from '../data/mockData';
import type { Photo } from '../types';

const { Title, Text } = Typography;

const CategoryPage: React.FC = () => {
  const { categoryId } = useParams<{ categoryId: string }>();
  
  const category = categories.find(cat => cat.id === categoryId);
  const filteredPhotos = categoryId === 'all' 
    ? photos 
    : photos.filter(photo => photo.category === categoryId);

  if (!category) {
    return (
      <div style={{ padding: '20px' }}>
        <Title level={2}>分类不存在</Title>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px' }}>
      <Title level={2}>{category.name}照片 ({filteredPhotos.length})</Title>
      
      <Row gutter={[16, 16]}>
        {filteredPhotos.map((photo: Photo) => (
          <Col span={8} key={photo.id}>
            <Link to={`/photo/${photo.id}`} style={{ textDecoration: 'none' }}>
              <Card
                hoverable
                cover={<img alt={photo.title} src={photo.url} style={{ height: '200px', objectFit: 'cover' }} />}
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
    </div>
  );
};

export default CategoryPage;
