import { StrictMode } from 'react';

import { createRoot } from 'react-dom/client';

import { App } from '@app/App';

import '@mantine/core/styles.css';
import './app.js';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
