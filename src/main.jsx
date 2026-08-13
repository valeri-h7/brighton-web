import { createRoot } from 'react-dom/client'

import App from './App.jsx'

import "./global.css";
import "./variables.css";

import "bootstrap-icons/font/bootstrap-icons.css";

import "./i18n";

createRoot(document.getElementById('root')).render(
    <App />

);
