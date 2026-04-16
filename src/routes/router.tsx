import { createBrowserRouter } from 'react-router-dom';
import App from '../App';
import GalleryPage from './GalleryPage';
import CategoryPage from './CategoryPage';
import PhotoDetailPage from './PhotoDetailPage';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        path: '/',
        element: <GalleryPage />,
      },
      {
        path: '/category/:categoryId',
        element: <CategoryPage />,
      },
      {
        path: '/photo/:photoId',
        element: <PhotoDetailPage />,
      },
    ],
  },
]);

export default router;
