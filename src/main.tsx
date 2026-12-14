import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'
import { BrowserRouter } from 'react-router-dom'
import GetProvider from './contexts/GetProvider'


ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
    <GetProvider>
      <App />
    </GetProvider>
    </BrowserRouter>
  </React.StrictMode>,
)
