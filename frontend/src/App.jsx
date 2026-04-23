import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'

import HomePage from './pages/HomePage'
import Dashboard from './pages/Dashboard'
import AddShop from './pages/AddShop'
import ShopDetails from './pages/ShopDetails'
import ProductDetails from './pages/ProductDetails'
import ExplorePage from './pages/ExplorePage'
import AddProduct from './pages/AddProduct'
import ProfilePage from './pages/ProfilePage'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white selection:bg-indigo-100 selection:text-indigo-600 font-sans">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/explore" element={<ExplorePage />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/add-shop" element={<AddShop />} />
            <Route path="/shop/:id" element={<ShopDetails />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/add-product/:shopId" element={<AddProduct />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App
