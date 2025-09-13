import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {BrowserRouter} from 'react-router-dom'
import UserContext from './Context/userContext.jsx'
import ResumeContext from './Context/resumeContext.jsx'
import Theme from './Context/ThemeContext.jsx'
import ThemeContext from './Context/ThemeContext.jsx'
createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  <UserContext>
  <ResumeContext>
  <ThemeContext>
     <App />
  </ThemeContext>
  </ResumeContext>
  </UserContext>
  </BrowserRouter>,
)
