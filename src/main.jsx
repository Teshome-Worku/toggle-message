import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import MessageToggle from './MessageToggle.jsx'
import './App.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MessageToggle />
  </StrictMode>,
)
