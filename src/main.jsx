import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.scss'  // .css → .scss로 변경
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
