import { BrowserRouter } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import { StoreProvider } from '@/context/StoreContext'
import { AppRoutes } from '@/routes/AppRoutes'

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <StoreProvider>
          <AppRoutes />
        </StoreProvider>
      </BrowserRouter>
    </MotionConfig>
  )
}

export default App
