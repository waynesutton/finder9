import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ConvexProvider, ConvexReactClient } from 'convex/react'
import { getConvexUrl } from '@convex-dev/static-hosting'
import './index.css'
import App from './App.tsx'

const convex = new ConvexReactClient(
  import.meta.env.VITE_CONVEX_URL ?? getConvexUrl(),
)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ConvexProvider client={convex}>
      <App />
    </ConvexProvider>
  </StrictMode>,
)
