import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';
import { ADMIN } from './config.js';

document.documentElement.classList.add('js');
if (!ADMIN) document.documentElement.classList.add('live');
createRoot(document.getElementById('root')).render(<App />);
