import React from "react";
import { BrowserRouter as Router,Routes,Route } from "react-router-dom";
import Navbar from './Components/Navbar';
import Footer from './Components/Footer';
import Home from './Pages/Home';
import About from './Pages/About';
import Disclaimer from './Pages/Disclaimer';
import ReturnPolicy from './Pages/ReturnPolicy';
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import ProductDetail from "./Pages/ProductDetail";
import Cart from "./Pages/Cart";
import Checkout from "./Pages/Checkout";
import OrderSuccessful from "./Pages/OrderSuccessful";
import Shop from "./Pages/Shop";
import Profile from "./Pages/Profile";
import AddProduct from "./Admin/AddProduct";
import AdminDashboard from "./Admin/AdminDeshboard";
import AdminProducts from "./Admin/AdminProducts";
import AdminOrders from "./Admin/AdminOrder";
import AdminUsers from "./Admin/AdminUser";
import EditProduct from "./Admin/EditProduct";



function App() {
  return (
    <Router>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/disclaimer' element={<Disclaimer />} />
        <Route path='/return' element={<ReturnPolicy />} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
        <Route path='/product/:id' element={<ProductDetail />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/checkout' element={<Checkout />} />
        <Route path='/shop' element={<Shop />} />
        <Route path='/profile' element={<Profile />} />
        <Route path='/ordersuccess' element={<OrderSuccessful />} />
        <Route path='/profile' element={<Profile />} />
        <Route path='/admin/addproduct' element={<AddProduct />} />
        <Route path='/admin' element={<AdminDashboard />} />
        <Route path='/admin/products' element={<AdminProducts />} />
        <Route path='/admin/orders' element={<AdminOrders />} />
        <Route path='/admin/users' element={<AdminUsers />} />
        <Route path='/admin/edit-product/:id' element={<EditProduct />} />

       
      </Routes>
      <Footer/>
    </Router>
  );
}

export default App;
