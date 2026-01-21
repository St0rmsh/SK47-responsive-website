import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import Animation from './components/common/Animation.jsx'
import NavContext from './context/NavContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <BrowserRouter>
   <Animation>
   <NavContext>
      <App />
   </NavContext>
   </Animation>
   </BrowserRouter>
  </StrictMode>,
)
