import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Landingpage from './assets/landingpage/components/loadingpage.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Landingpage Text="Welcome to the Landing Page" />
  </StrictMode>,
)
