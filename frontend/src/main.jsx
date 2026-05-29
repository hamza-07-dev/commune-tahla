import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App            from './App';

/* ── Design system CSS (order matters) ─────────────── */
import './styles/tokens.css';
import './styles/base.css';
import './styles/animations.css';
import './styles/components.css';
import './styles/responsive.css';
import './styles/search.css';
import './styles/media.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);