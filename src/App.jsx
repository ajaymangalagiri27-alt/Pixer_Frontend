import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import Home from './pages/Home'
import Categories from './pages/Categories'
import Deals from './pages/Deals'
import Cart from './pages/Cart'
import Login from './pages/Login'
import Sell from './pages/Sell'

// Placeholder pages
const Register = () => (
  <div className="container-pixer py-5 text-center">
    <h2>Create Account</h2>
    <p className="text-secondary">Registration page coming soon</p>
  </div>
)

const ForgotPassword = () => (
  <div className="container-pixer py-5 text-center">
    <h2>Reset Password</h2>
    <p className="text-secondary">Password reset coming soon</p>
  </div>
)

const CategoryDetail = () => (
  <div className="container-pixer py-5">
    <h2>Category Products</h2>
    <p className="text-secondary">Products in this category</p>
  </div>
)

const ProductDetail = () => (
  <div className="container-pixer py-5">
    <h2>Product Details</h2>
    <p className="text-secondary">Full product information</p>
  </div>
)

const Checkout = () => (
  <div className="container-pixer py-5">
    <h2>Checkout</h2>
    <p className="text-secondary">Complete your purchase</p>
  </div>
)

const Featured = () => (
  <div className="container-pixer py-5">
    <h2>Featured Products</h2>
    <p className="text-secondary">Handpicked premium assets</p>
  </div>
)

const Browse = () => (
  <div className="container-pixer py-5">
    <h2>Browse All Products</h2>
    <p className="text-secondary">Explore our full catalog</p>
  </div>
)

const About = () => (
  <div className="container-pixer py-5">
    <h2>About PIXER</h2>
    <p className="text-secondary">Learn about our marketplace</p>
  </div>
)

const Contact = () => (
  <div className="container-pixer py-5">
    <h2>Contact Us</h2>
    <p className="text-secondary">Get in touch with our team</p>
  </div>
)

const Help = () => (
  <div className="container-pixer py-5">
    <h2>Help Center</h2>
    <p className="text-secondary">Find answers and support</p>
  </div>
)

const Privacy = () => (
  <div className="container-pixer py-5">
    <h2>Privacy Policy</h2>
    <p className="text-secondary">Your data privacy matters</p>
  </div>
)

const Terms = () => (
  <div className="container-pixer py-5">
    <h2>Terms of Service</h2>
    <p className="text-secondary">Our terms and conditions</p>
  </div>
)

const NotFound = () => (
  <div className="container-pixer py-5 text-center">
    <h1 className="display-1 fw-bold text-muted">404</h1>
    <h2>Page Not Found</h2>
    <p className="text-secondary">The page you're looking for doesn't exist.</p>
    <Link to="/" className="btn-pixer-primary text-decoration-none mt-3">
      Back to Home
    </Link>
  </div>
)

// Import Link for 404 page
import { Link } from 'react-router-dom'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          
          {/* Auth Routes */}
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route path="forgot-password" element={<ForgotPassword />} />
          
          {/* Category Routes */}
          <Route path="categories" element={<Categories />} />
          <Route path="category/:slug" element={<CategoryDetail />} />
          
          {/* Deals & Featured */}
          <Route path="deals" element={<Deals />} />
          <Route path="featured" element={<Featured />} />
          
          {/* Product Routes */}
          <Route path="product/:id" element={<ProductDetail />} />
          <Route path="browse" element={<Browse />} />
          
          {/* Cart & Checkout */}
          <Route path="cart" element={<Cart />} />
          <Route path="checkout" element={<Checkout />} />
          
          {/* Sell */}
          <Route path="sell" element={<Sell />} />
          
          {/* Static Pages */}
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="help" element={<Help />} />
          <Route path="privacy" element={<Privacy />} />
          <Route path="terms" element={<Terms />} />
          
          {/* 404 Catch All */}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App