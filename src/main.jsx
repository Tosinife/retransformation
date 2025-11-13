import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import ReactDOM from 'react-dom/client';
import './index.css'
import App from './App.jsx'
import '@fortawesome/fontawesome-free/css/all.min.css';

const root= ReactDOM.createRoot(document.getElementById('root'));root.render(
  <StrictMode>
    <App />
  </StrictMode>,
);
