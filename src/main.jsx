import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import App from './App';
import { BASENAME } from './config/site';
import './index.css';

const app = (
  <StrictMode>
    <HelmetProvider>
      <BrowserRouter basename={BASENAME}>
        <App />
      </BrowserRouter>
    </HelmetProvider>
  </StrictMode>
);

const root = document.getElementById('root');
// Prerendered pages are hydrated; `npm run dev` renders from scratch.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);