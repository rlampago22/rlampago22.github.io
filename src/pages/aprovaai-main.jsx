import React from 'react';
import { createRoot } from 'react-dom/client';
import { I18nProvider } from '../i18n';
import AprovaCase from './AprovaCase.jsx';
import '../styles.css';
import '../theme.css';

createRoot(document.getElementById('root')).render(<React.StrictMode><I18nProvider page="aprovaai"><AprovaCase /></I18nProvider></React.StrictMode>);
