import {Routes, Route} from "react-router-dom";

import ABOUT from './pages/Aboutus';
import HOME from './pages/Home';
import CATEGORIES from './pages/Categories';
import CONTACTUS from './pages/Contactus';
import LOGIN from './pages/Auth/login';
import FORGOT from './pages/Auth/forgot'
import PrivateRoute from "./components/Routes/Private";
import AdminRoute from "./components/Routes/AdminRoute";
import Dashboard from "./pages/user/Dashboard";
import AdminDashboard from "./pages/Admin/AdminDashboard";
import CreateCategory from "./pages/Admin/CreateCategory"
import CreateProduct from "./pages/Admin/CreateProduct";
import Products from "./pages/Admin/Products";
import UpdateProduct from "./pages/Admin/UpdateProduct";
import Profile from "./pages/user/Profile";
import Orders from "./pages/user/Orders";


import Register from "./pages/Auth/Register";
import CartPage from "./pages/CartPage";


;
function App() {
  return (
    <>
    {/* <Header/>    */}
      <Routes>
        <Route path="/" element={<HOME />} />
        <Route path="/aboutus" element={<ABOUT/>} />
        <Route path="/contactus" element={<CONTACTUS/>} />
        <Route path="/category" element={<CATEGORIES/>} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/register" element={<Register/>} />
        <Route path="/login" element={<LOGIN/>} />
        <Route path="/forgot" element={<FORGOT/>} />

        <Route path="/dashboard" element={<PrivateRoute/>}>
        <Route path="user" element={<Dashboard />} />
        <Route path="user/orders" element={<Orders />} />
        <Route path="user/profile" element={<Profile />} /> 
        </Route>

        <Route path="/dashboard" element={<AdminRoute />}>
          <Route path="admin" element={<AdminDashboard />} />
          <Route path="admin/create-category" element={<CreateCategory />} /> 
          <Route path="admin/create-product" element={<CreateProduct />} />
          <Route path="admin/product/:slug" element={<UpdateProduct />} /> 
          <Route path="admin/products" element={<Products />} />
          {/* <Route path="admin/orders" element={<AdminOrders />} />    */}
        </Route>
      </Routes>
    </>
  );
}

export default App;
