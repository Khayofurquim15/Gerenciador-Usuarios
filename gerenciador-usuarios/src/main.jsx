import React from 'react';
import { createRoot } from 'react-dom/client';
import { StrictMode } from 'react';
import { createBrowserRouter, RouterProvider} from 'react-router';
import './index.css';
import App from './pages/home/App.jsx';
import Usuarios from './pages/usuarios/usuarios.jsx';
import Layout from './components/layout/layout.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />, // Layout Principal //
    children: [
      {
        index: true,     // Rota padrão quando acessar "/" //
        element: <App />
      },
      {
        path: "/usuarios",  // Rota usuarios //
        element: <Usuarios />
      }
    ]
  }

]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
