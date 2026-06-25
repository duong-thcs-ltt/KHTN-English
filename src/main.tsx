try {
  if (typeof window !== "undefined") {
    const originalFetch = window.fetch || (window.constructor && window.constructor.prototype ? window.constructor.prototype.fetch : null);
    if (originalFetch) {
      let currentFetch = originalFetch;
      Object.defineProperty(window, 'fetch', {
        get() {
          return currentFetch;
        },
        set(value) {
          currentFetch = value;
        },
        configurable: true,
        enumerable: true
      });
    }
  }
} catch (e) {
  console.warn("Could not patch window.fetch in main.tsx:", e);
}

import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
