import type { Photo, Category } from '../types';

export const photos: Photo[] = [
  {
    id: 1,
    title: '夏日海滩',
    description: '阳光明媚的海滩，海浪拍打着沙滩',
    category: 'nature',
    url: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=summer%20beach%20with%20clear%20blue%20water%20and%20white%20sand&image_size=landscape_16_9',
    createdAt: '2024-06-01',
    exif: {
      '相机型号': 'Canon EOS R5',
      '光圈': 'f/2.8',
      '快门速度': '1/1000s',
      'ISO': '100',
      '焦距': '24mm',
      '拍摄时间': '2024-06-01 14:30:00',
      '图片尺寸': '216.0mm x 144.0mm'
    }
  },
  {
    id: 2,
    title: '城市夜景',
    description: '繁华的城市夜景，灯光闪烁',
    category: 'city',
    url: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=city%20night%20view%20with%20bright%20lights%20and%20skyscrapers&image_size=landscape_16_9',
    createdAt: '2024-06-02',
    exif: {
      '相机型号': 'Sony A7R IV',
      '光圈': 'f/1.8',
      '快门速度': '1/60s',
      'ISO': '3200',
      '焦距': '35mm',
      '拍摄时间': '2024-06-02 20:15:00',
      '图片尺寸': '216.0mm x 144.0mm'
    }
  },
  {
    id: 3,
    title: '山间瀑布',
    description: '壮观的山间瀑布，水流湍急',
    category: 'nature',
    url: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=mountain%20waterfall%20with%20clear%20water%20flowing%20down&image_size=landscape_16_9',
    createdAt: '2024-06-03',
    exif: {
      '相机型号': 'Nikon Z7 II',
      '光圈': 'f/8.0',
      '快门速度': '1/30s',
      'ISO': '100',
      '焦距': '16mm',
      '拍摄时间': '2024-06-03 10:45:00',
      '图片尺寸': '216.0mm x 144.0mm'
    }
  },
  {
    id: 4,
    title: '城市公园',
    description: '美丽的城市公园，绿树成荫',
    category: 'city',
    url: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=beautiful%20city%20park%20with%20green%20trees%20and%20flowers&image_size=landscape_16_9',
    createdAt: '2024-06-04',
    exif: {
      '相机型号': 'Fujifilm X-T4',
      '光圈': 'f/4.0',
      '快门速度': '1/250s',
      'ISO': '200',
      '焦距': '18mm',
      '拍摄时间': '2024-06-04 09:30:00',
      '图片尺寸': '216.0mm x 144.0mm'
    }
  },
  {
    id: 5,
    title: '星空',
    description: '璀璨的星空，银河清晰可见',
    category: 'nature',
    url: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=starry%20night%20sky%20with%20visible%20galaxy&image_size=landscape_16_9',
    createdAt: '2024-06-05',
    exif: {
      '相机型号': 'Canon EOS R6',
      '光圈': 'f/1.4',
      '快门速度': '20s',
      'ISO': '6400',
      '焦距': '24mm',
      '拍摄时间': '2024-06-05 23:15:00',
      '图片尺寸': '216.0mm x 144.0mm'
    }
  },
  {
    id: 6,
    title: '城市天际线',
    description: '壮观的城市天际线，高楼林立',
    category: 'city',
    url: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=impressive%20city%20skyline%20with%20tall%20buildings&image_size=landscape_16_9',
    createdAt: '2024-06-06',
    exif: {
      '相机型号': 'Sony A7S III',
      '光圈': 'f/5.6',
      '快门速度': '1/125s',
      'ISO': '400',
      '焦距': '70mm',
      '拍摄时间': '2024-06-06 18:45:00',
      '图片尺寸': '216.0mm x 144.0mm'
    }
  },
  {
    id: 7,
    title: '森林小径',
    description: '宁静的森林小径，阳光透过树叶',
    category: 'nature',
    url: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=peaceful%20forest%20path%20with%20sunlight%20through%20trees&image_size=landscape_16_9',
    createdAt: '2024-06-07',
    exif: {
      '相机型号': 'Nikon Z6 II',
      '光圈': 'f/5.6',
      '快门速度': '1/125s',
      'ISO': '100',
      '焦距': '50mm',
      '拍摄时间': '2024-06-07 11:30:00',
      '图片尺寸': '216.0mm x 144.0mm'
    }
  },
  {
    id: 8,
    title: '现代建筑',
    description: '现代风格的建筑，设计独特',
    category: 'city',
    url: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20architecture%20with%20unique%20design&image_size=landscape_16_9',
    createdAt: '2024-06-08',
    exif: {
      '相机型号': 'Fujifilm X-Pro3',
      '光圈': 'f/8.0',
      '快门速度': '1/60s',
      'ISO': '100',
      '焦距': '23mm',
      '拍摄时间': '2024-06-08 15:20:00',
      '图片尺寸': '216.0mm x 144.0mm'
    }
  },
  // 添加用户提供的真实图片
  {
    id: 9,
    title: '真实照片1',
    description: '用户上传的真实照片',
    category: 'nature',
    url: '/继隆-1.jpg',
    createdAt: '2026-04-16',
    exif: {
      '相机型号': 'Canon EOS 5D Mark IV',
      '光圈': 'f/4.0',
      '快门速度': '1/125s',
      'ISO': '100',
      '焦距': '50mm',
      '拍摄时间': '2024-06-09 12:00:00',
      '图片尺寸': '216.0mm x 144.0mm'
    }
  },
  {
    id: 10,
    title: '真实照片2',
    description: '用户上传的真实照片',
    category: 'city',
    url: '/继隆-2.jpg',
    createdAt: '2026-04-16',
    exif: {
      '相机型号': 'Sony A7 III',
      '光圈': 'f/2.8',
      '快门速度': '1/250s',
      'ISO': '100',
      '焦距': '35mm',
      '拍摄时间': '2026-04-16 14:30:00',
      '图片尺寸': '216.0mm x 144.0mm'
    }
  },
  {
    id: 11,
    title: '真实照片3',
    description: '用户上传的真实照片',
    category: 'nature',
    url: '/继隆-3.jpg',
    createdAt: '2026-04-16',
    exif: {
      '相机型号': 'Nikon D850',
      '光圈': 'f/5.6',
      '快门速度': '1/60s',
      'ISO': '400',
      '焦距': '70-200mm',
      '拍摄时间': '2026-04-16 16:45:00',
      '图片尺寸': '216.0mm x 144.0mm'
    }
  },
];

export const categories: Category[] = [
  {
    id: 'all',
    name: '全部',
    count: photos.length,
  },
  {
    id: 'nature',
    name: '自然',
    count: photos.filter(photo => photo.category === 'nature').length,
  },
  {
    id: 'city',
    name: '城市',
    count: photos.filter(photo => photo.category === 'city').length,
  },
];
