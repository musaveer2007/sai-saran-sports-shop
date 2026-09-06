import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { useAuthStore } from './store/useAuthStore'

import './index.css'
import App from './App.jsx'

function Root() {
  const initializeAuth = useAuthStore(state => state.initialize)
  const user = useAuthStore(state => state.user)

  useEffect(() => {
    initializeAuth()
  }, [initializeAuth])



  return (
    <BrowserRouter>
      <App />
    </BrowserRouter>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Root />
  </StrictMode>,
)
