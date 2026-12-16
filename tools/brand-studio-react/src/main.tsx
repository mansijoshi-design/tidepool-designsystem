import { createRoot } from 'react-dom/client'
import tokens from '../../../css/tokens.css?inline'
import components from '../../../css/components.css?inline'
import App from './App'

/* Studio chrome only: Tidepool tokens need data-theme on an element. The viewer sets it on <html>, or sets nothing for "system". */
const style = document.createElement('style')
style.textContent = tokens + '\n' + components + `
html,body{height:auto}
body{margin:0;background:var(--background-default);color:var(--foreground-default);padding-block:16px;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px))}
.row{display:flex;flex-wrap:wrap;align-items:center;gap:var(--space-3)}
main>*{min-width:0}`
document.head.appendChild(style)

const mq = window.matchMedia('(prefers-color-scheme: dark)')
function applyTheme() {
  const set = document.documentElement.getAttribute('data-theme')
  document.body.setAttribute('data-theme', set === 'dark' || set === 'light' ? set : mq.matches ? 'dark' : 'light')
}
applyTheme(); mq.addEventListener('change', applyTheme)
new MutationObserver(applyTheme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })

createRoot(document.getElementById('root')!).render(<App />)
