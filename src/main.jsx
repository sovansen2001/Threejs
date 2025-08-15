import React from 'react'; // ✅ This is required for JSX to work
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css'; // optional

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);