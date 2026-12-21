import { createRoot } from 'react-dom/client'
import './style.css'
import { PublicPage } from './app/PublicPage'

createRoot(document.getElementById('root')!).render(<PublicPage/>)
