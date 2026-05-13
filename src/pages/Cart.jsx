import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Container, Row, Col, Table, Form, Button, Badge } from 'react-bootstrap'

const initialCartItems = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=100&h=100&fit=crop',
    title: 'SaaS Dashboard UI Kit - Figma & React Components',
    price: 49.99,
    quantity: 1,
    seller: 'PixelCrafters'
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=100&h=100&fit=crop',
    title: 'E-Commerce React Starter Kit with Next.js 14',
    price: 79.00,
    quantity: 1,
    seller: 'CodeMasters'
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=100&h=100&fit=crop',
    title: '3D Icon Pack - 500+ Customizable Icons',
    price: 29.00,
    quantity: 2,
    seller: 'DesignStudio'
  }
]

const Cart = () => {
  const [cartItems, setCartItems] = useState(initialCartItems)
  const [couponCode, setCouponCode] = useState('')

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return
    setCartItems(items => items.map(item => 
      item.id === id ? { ...item, quantity: newQuantity } : item
    ))
  }

  const removeItem = (id) => {
    setCartItems(items => items.filter(item => item.id !== id))
  }

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const tax = subtotal * 0.08
  const total = subtotal + tax

  return (
    <div className="cart-page">
      <Container className="py-5">
        <h1 className="fw-bold mb-4">Shopping Cart</h1>
        
        {cartItems.length === 0 ? (
          <div className="text-center py-5">
            <div className="fs-1 mb-3">🛒</div>
            <h3>Your cart is empty</h3>
            <p className="text-secondary mb-4">Start browsing our digital products</p>
            <Link to="/browse" className="btn-pixer-primary text-decoration-none">
              Continue Shopping
            </Link>
          </div>
        ) : (
          <Row>
            {/* Cart Items */}
            <Col lg={8}>
              <div className="cart-items-wrapper">
                {cartItems.map((item) => (
                  <div key={item.id} className="cart-item">
                    <div className="d-flex gap-3">
                      <img src={item.image} alt={item.title} className="cart-item-image rounded-3" />
                      <div className="flex-grow-1">
                        <h5 className="cart-item-title">{item.title}</h5>
                        <p className="cart-item-seller text-secondary mb-2">Sold by {item.seller}</p>
                        <div className="d-flex justify-content-between align-items-center">
                          <div className="d-flex align-items-center gap-2">
                            <button 
                              className="quantity-btn"
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            >-</button>
                            <span className="quantity-value">{item.quantity}</span>
                            <button 
                              className="quantity-btn"
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            >+</button>
                          </div>
                          <div className="text-end">
                            <h5 className="cart-item-price mb-0">${(item.price * item.quantity).toFixed(2)}</h5>
                            <button 
                              className="btn btn-link text-danger p-0 small"
                              onClick={() => removeItem(item.id)}
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Coupon */}
              <div className="coupon-section mt-4 p-4 rounded-4 bg-white border">
                <h6 className="fw-bold mb-3">Have a coupon?</h6>
                <div className="d-flex gap-2">
                  <Form.Control 
                    type="text" 
                    placeholder="Enter coupon code"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="rounded-pill"
                  />
                  <Button variant="outline-primary" className="rounded-pill px-4">
                    Apply
                  </Button>
                </div>
              </div>
            </Col>

            {/* Order Summary */}
            <Col lg={4}>
              <div className="cart-summary p-4 rounded-4 bg-white border sticky-top" style={{ top: '100px' }}>
                <h5 className="fw-bold mb-4">Order Summary</h5>
                
                <div className="d-flex justify-content-between mb-2">
                  <span className="text-secondary">Subtotal</span>
                  <span className="fw-medium">${subtotal.toFixed(2)}</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span className="text-secondary">Tax (8%)</span>
                  <span className="fw-medium">${tax.toFixed(2)}</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span className="text-secondary">Discount</span>
                  <span className="fw-medium text-success">-$0.00</span>
                </div>
                
                <hr />
                
                <div className="d-flex justify-content-between mb-4">
                  <span className="fw-bold">Total</span>
                  <span className="fw-bold fs-5 text-primary">${total.toFixed(2)}</span>
                </div>

                <Link to="/checkout" className="btn-pixer-primary w-100 text-decoration-none mb-3">
                  Proceed to Checkout
                </Link>
                
                <Link to="/browse" className="btn btn-outline-primary w-100 rounded-pill">
                  Continue Shopping
                </Link>

                <div className="mt-3 text-center">
                  <small className="text-muted">
                    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className="me-1">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                    </svg>
                    Secure SSL Checkout
                  </small>
                </div>
              </div>
            </Col>
          </Row>
        )}
      </Container>
    </div>
  )
}

export default Cart