import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './assets/style/style.css'
import App from './assets/components/counter.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
