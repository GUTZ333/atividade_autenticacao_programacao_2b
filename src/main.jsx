import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, Route, Router } from 'react-router-dom'
import SignUp from './SignUp.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <BrowserRouter>
      <Router>
        <Route element={<SignUp />} path='/sign-up' />
      </Router>
    </BrowserRouter> */}
    <App />
  </StrictMode>,
)
