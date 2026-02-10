import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './app.css' // Ensure this matches your CSS filename!
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)