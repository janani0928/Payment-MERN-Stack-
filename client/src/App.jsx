import React from 'react'
import { CartProvider } from './context/CartContext'
import Cart from './components/Cart'
import ProductList from './components/ProductList'
import { Routes, Route } from 'react-router-dom'
import AdminAddProduct from './components/AdminAddProduct'
import AdminLogin from './components/AdminLogin'
import Success from './components/Success'
import './App.css'
import './components/Navbar.jsx'
import Navbar from './components/Navbar.jsx'



const App = () => {

    const [isAdmin, setIsAdmin] = React.useState(false);
    return (
        <CartProvider>
            <div>

        <Navbar />
                <Routes>
                    {/* USER SIDE */}
                    <Route path="/"
                        element={
                            <>
                                <ProductList />
                                
                            </>
                        }
                    />

                    <Route path="/success" element={<Success />} />
                    {/* ADMIN SIDE */}
                    <Route
                        path="/admin"
                        element={<AdminAddProduct onLogin={setIsAdmin} />}
                    />

                    <Route
                        path="/admin/addProduct"
                        element={
                            isAdmin ? (
                                <AdminAddProduct />
                            ) : (
                                <AdminLogin onLogin={setIsAdmin} />
                            )
                        }
                    />
                    <Route path="/admin/login" element={<AdminLogin onLogin={setIsAdmin} />} />
                   <Route path="/cart" element={<Cart />} />    
                </Routes>

            </div>

        </CartProvider>
    );
}

export default App
