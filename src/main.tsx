import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'

import './index.css';
import 'normalize.css';

// Theme
import "primereact/resources/themes/lara-dark-indigo/theme.css";
// Core CSS
import "primereact/resources/primereact.min.css";
// Icons
import "primeicons/primeicons.css";
// PrimeFlex
import "primeflex/primeflex.css";


createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <App />
    </StrictMode>,
)
