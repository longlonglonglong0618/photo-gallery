export interface Photo {
  id: number;
  title: string;
  description: string;
  category: string;
  url: string;
  createdAt: string;
  exif?: Record<string, string>;
}

export interface Category {
  id: string;
  name: string;
  count: number;
}
