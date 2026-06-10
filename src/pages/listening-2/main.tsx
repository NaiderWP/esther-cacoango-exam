import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import ListeningTwoPage from './index.tsx';
import '../../index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ListeningTwoPage />
  </StrictMode>,
);
