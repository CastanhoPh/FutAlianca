import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource/urbanist/400.css'
import '@fontsource/urbanist/500.css'
import '@fontsource/urbanist/600.css'
import '@fontsource/urbanist/700.css'
import '@fontsource/urbanist/800.css'
import './index.css'
import App from './App.tsx'
import { ViewModeProvider } from './context/ViewMode'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <ViewModeProvider>
        <App />
      </ViewModeProvider>
    </BrowserRouter>
  </StrictMode>,
)
