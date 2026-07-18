import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import { PortfolioDataProvider } from './context/PortfolioDataContext.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <PortfolioDataProvider>
        <App />
      </PortfolioDataProvider>
    </BrowserRouter>
  </StrictMode>,
)
