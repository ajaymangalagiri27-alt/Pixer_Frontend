import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Navbar, Container, Nav, Form, Button, Badge } from 'react-bootstrap'

const NavbarPixer = ({ cartCount = 0 }) => {
  const location = useLocation()
  const isActive = (path) => location.pathname === path

  return (
    <Navbar expand="lg" className="navbar-pixer sticky-top">
      <Container>
        {/* Logo */}
        <Navbar.Brand as={Link} to="/" className="navbar-brand-pixer">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <rect width="32" height="32" rx="8" fill="url(#logo-gradient)" />
            <path d="M8 20L14 10L20 20H8Z" fill="white" />
            <path d="M18 20L24 10L24 20H18Z" fill="white" opacity="0.5" />
            <defs>
              <linearGradient id="logo-gradient" x1="0" y1="0" x2="32" y2="32">
                <stop stopColor="#4F46E5" />
                <stop offset="1" stopColor="#06B6D4" />
              </linearGradient>
            </defs>
          </svg>
          PIXER
        </Navbar.Brand>


        {/* Collapsible Content */}
        <Navbar.Collapse id="pixer-navbar">
          
          {/* Search Bar - Centered with flex-grow */}
          <div className="search-wrapper-pixer">
            <Form.Control
              type="search"
              placeholder="Search digital products..."
              className="search-input-pixer"
            />
            <Button className="search-button-pixer">
              <svg width="16" height="16" fill="none" stroke="white" strokeWidth="2.5" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
            </Button>
          </div>

          {/* Navigation Links - Right Side */}
          <Nav className="nav-links-pixer">
            <Nav.Link as={Link} to="/" className={`nav-link-pixer ${isActive('/') ? 'active' : ''}`}>
              Home
            </Nav.Link>
            <Nav.Link as={Link} to="/categories" className={`nav-link-pixer ${isActive('/categories') ? 'active' : ''}`}>
              Categories
            </Nav.Link>
            <Nav.Link as={Link} to="/deals" className={`nav-link-pixer ${isActive('/deals') ? 'active' : ''}`}>
              Deals
            </Nav.Link>

            {/* Cart */}
            <Nav.Link as={Link} to="/cart" className="nav-link-pixer cart-link-pixer">
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 01-8 0" />
              </svg>
              {cartCount > 0 && (
                <Badge bg="danger" className="cart-badge-pixer">
                  {cartCount}
                </Badge>
              )}
            </Nav.Link>

            {/* Auth Buttons */}
            <div className="auth-buttons-pixer">
              <Button as={Link} to="/login" variant="outline-primary" className="btn-login-pixer">
                Login
              </Button>
              <Button as={Link} to="/register" className="btn-sell-pixer">
                Start Selling
              </Button>
            </div>
          </Nav>

        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default NavbarPixer