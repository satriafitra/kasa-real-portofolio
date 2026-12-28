import { createBrowserRouter } from 'react-router'
import { Layout } from '@/components/layout/Layout'
import { LoadingPage } from '@/pages/LoadingPage'
import { ErrorPage } from '@/pages/ErrorPage'
import { HomePage } from '@/pages/HomePage'
import { NotFoundPage } from '@/pages/NotFoundPage'

export const router = createBrowserRouter([
  {
    element: <Layout />,
    errorElement: <ErrorPage />,
    HydrateFallback: LoadingPage,
    children: [
      { index: true, element: <HomePage /> },
      {
        path: 'work/:slug',
        lazy: async () => ({ Component: (await import('@/pages/ProjectPage')).ProjectPage }),
      },
      {
        path: 'about',
        lazy: async () => ({ Component: (await import('@/pages/AboutPage')).AboutPage }),
      },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
