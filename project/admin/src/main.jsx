import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

const registerSW = () => {
  navigator.serviceWorker.register('/admin/service-worker.js', { scope: '/admin/' })
    .then((registration) => {
      console.log('✅ Service Worker registered:', registration);
    })
    .catch((error) => {
      console.log('❌ Service Worker registration failed:', error);
    });
};

if ('serviceWorker' in navigator) {
  if (document.readyState === 'complete') {
    registerSW();
  } else {
    window.addEventListener('load', registerSW);
  }
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
