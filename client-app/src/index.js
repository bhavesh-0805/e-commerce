import React from 'react';
import { AuthProvider } from './context/auth';
import ReactDOM from 'react-dom/client';
import {BrowserRouter} from "react-router-dom";
import './index.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import APP from './App';
import { CartProvider } from './context/cart';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <>
  <AuthProvider>
  <CartProvider>
    <BrowserRouter>
      <APP/>
    </BrowserRouter>
  </CartProvider>
  </AuthProvider>
    
  </>
)
