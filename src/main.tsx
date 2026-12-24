import React from 'react'
import { createRoot } from 'react-dom/client'
import './i18n'
import App from './App'
import { tracking } from './tracking'
import { registerSW } from 'virtual:pwa-register'

registerSW({ immediate: true })


createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)

void tracking()
