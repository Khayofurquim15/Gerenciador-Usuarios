import React from 'react';
import { createRoot } from 'react-dom/client';
import { StrictMode } from 'react';
import { createBrowserRouter } from 'react-router';
import { RouterProvider } from 'react-router';
import './index.css';
import App from './pages/home/App.jsx';
import Usuarios from './pages/usuarios/usuarios.jsx';

const router = createBrowserRouter([
  {
    path:"/",
    element: <App />,
  },
  {
    path:"*",
    element: <h2>Rota não encontrada...</h2>,
  },
  {
    path:"/usuarios",
    element: <Usuarios />,
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
