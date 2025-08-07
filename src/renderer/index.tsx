import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/App.css';

// 创建React根元素
const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('找不到root元素');

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);