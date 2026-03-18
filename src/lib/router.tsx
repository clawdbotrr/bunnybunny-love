import { createBrowserRouter } from 'react-router-dom';
import { AppLayout } from '../layouts/AppLayout';
import { AfterglowPage } from '../pages/AfterglowPage';
import { HomePage } from '../pages/HomePage';
import { SweetenerPage } from '../pages/SweetenerPage';
import { WhisperPage } from '../pages/WhisperPage';
import { appRoutes } from './routes';

export const router = createBrowserRouter([
  {
    path: appRoutes.home,
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: appRoutes.whisper.slice(1),
        element: <WhisperPage />,
      },
      {
        path: appRoutes.afterglow.slice(1),
        element: <AfterglowPage />,
      },
      {
        path: appRoutes.sweetener.slice(1),
        element: <SweetenerPage />,
      },
    ],
  },
]);
