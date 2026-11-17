import { createRoot } from 'react-dom/client'
import tokens from '../../../css/tokens.css?inline'
import components from '../../../css/components.css?inline'
import App from './App'

const style = document.createElement('style')
style.textContent = tokens + '\n' + components + '\n.row{display:flex;flex-wrap:wrap;align-items:center;gap:var(--space-3)}'
document.head.appendChild(style)
createRoot(document.getElementById('root')!).render(<App />)
