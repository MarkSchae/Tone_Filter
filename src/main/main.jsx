import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from '../components/tone-filter-app-groq.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
