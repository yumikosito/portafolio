import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'
import GetProvider from './contexts/GetProvider'


ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <GetProvider>
      <App />
    </GetProvider>
  </React.StrictMode>,
)
