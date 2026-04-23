import React from 'react';
import ReactDOM from 'react-dom/client';
import { RecipeProvider } from './context/RecipeContext';
import App from './App';
import './index.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <RecipeProvider>
      <App />
    </RecipeProvider>
  </React.StrictMode>
);
