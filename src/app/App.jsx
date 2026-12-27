import { RouterProvider } from 'react-router/dom'
import { SmoothScroll } from './providers/SmoothScroll'
import { ThemeProvider } from './providers/ThemeProvider'
import { router } from './routes'

export function App() {
  return (
    <ThemeProvider>
      <SmoothScroll>
        <RouterProvider router={router} />
      </SmoothScroll>
    </ThemeProvider>
  )
}
