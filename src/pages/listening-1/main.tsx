import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import ListeningOnePage from './index.tsx';
import '../../index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ListeningOnePage />
  </StrictMode>,
);
