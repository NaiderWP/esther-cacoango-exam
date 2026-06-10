import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import LeadInPage from './pages/lead-in/index.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LeadInPage />
  </StrictMode>,
);

