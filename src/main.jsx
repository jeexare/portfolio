import { createRoot } from 'react-dom/client'
import './styles/global.css'
import App from './App'
import { SettingsProvider } from './context/Settings'

createRoot(document.getElementById('root')).render(
  <SettingsProvider>
    <App />
  </SettingsProvider>
)
