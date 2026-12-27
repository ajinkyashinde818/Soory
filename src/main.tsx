import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router'
import '@fontsource-variable/cormorant-garamond'
import '@fontsource-variable/nunito'
import '@fontsource/allura/latin-400.css'
import '@fontsource/kalam/latin-400.css'
import '@fontsource/kalam/devanagari-400.css'
import './styles/global.css'
import './styles/animations.css'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>,
)
