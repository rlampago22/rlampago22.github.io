import React from 'react';
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import App from './App.jsx';
import { I18nProvider } from './i18n';
import './styles.css';
import './project-updates.css';
import './theme.css';

// Rendered synchronously so the first frame (and the page-to-page view transition) already has the content.
const root = createRoot(document.getElementById('root'));
flushSync(() => root.render(<React.StrictMode><I18nProvider><App /></I18nProvider></React.StrictMode>));
