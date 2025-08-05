import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Amplify } from 'aws-amplify';
import { Auth } from '@aws-amplify/auth';
import App from './App.tsx';
import './index.css';
import { awsConfig } from './config/aws-config.ts';

// Configure Amplify
try {
  Amplify.configure(awsConfig);
  Auth.configure(awsConfig);
} catch (error) {
  console.error('Error configuring Amplify:', error);
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);