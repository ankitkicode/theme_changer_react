/**
 * Main Entry Point
 * 
 * Imports theme.css and renders the App component.
 */

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './theme.css'; // Import theme system

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
