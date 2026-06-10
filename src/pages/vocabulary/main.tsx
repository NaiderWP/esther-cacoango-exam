import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import VocabularyPage from './index.tsx';
import '../../index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <VocabularyPage />
  </StrictMode>,
);
