import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Analytics } from '@vercel/analytics/react'
import './index.css'
import App from './App.tsx'

if (typeof window !== 'undefined') {
  console.log(
    '%ckennethbulaga.co %c Software Developer · Davao City, PH\n%cPress Cmd+K (or Ctrl+K) to search projects by stack, or reach out: kennethbulaga.dev@gmail.com',
    'background:#1D4ED8;color:#F7F5F0;padding:3px 7px;border-radius:3px;font-family:monospace;font-weight:600;',
    'color:#6B6A64;font-family:monospace;padding-left:4px;',
    'color:#6B6A64;font-family:monospace;line-height:1.6;'
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
    <Analytics />
  </StrictMode>,
)
