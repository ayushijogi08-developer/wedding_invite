import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import { InviteProvider } from './data/InviteContext.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <InviteProvider>
      <App />
    </InviteProvider>
  </StrictMode>
);
