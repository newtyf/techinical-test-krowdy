import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { QuotationSystem } from './QuotationSystem';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QuotationSystem />
  </StrictMode>,
)
