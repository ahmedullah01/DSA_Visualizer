import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { initExtensionGuard } from './utils/extensionGuard'
import App from './App.jsx'

initExtensionGuard();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
