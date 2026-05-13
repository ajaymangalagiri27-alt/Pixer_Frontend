import React from 'react'
import { Row, Col, Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'

const categories = [
  { name: 'Electronics', icon: '💻', count: '2.4k items' },
  { name: 'Fashion', icon: '👕', count: '5.1k items' },
  { name: 'Home', icon: '🏠', count: '1.8k items' },
  { name: 'Sports', icon: '⚽', count: '980 items' },
  { name: 'Books', icon: '📚', count: '3.2k items' },
  { name: 'Vehicles', icon: '🚗', count: '450 items' }
]

const featuredProducts = [
  {
    id: 1,
    image:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop',
    title: 'Premium Wireless Headphones with Noise Cancellation',
    price: 89.99,
    originalPrice: 129.99,
    category: 'Electronics',
    location: 'New York, NY',
    rating: 4.5,
    reviews: 128,
    condition: 'New'
  },
  {
    id: 2,
    image:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop',
    title: 'Smart Watch Series 5 - Fitness Tracker',
    price: 199.0,
    originalPrice: 249.0,
    category: 'Electronics',
    location: 'Los Angeles, CA',
    rating: 4.8,
    reviews: 256,
    condition: 'New'
  },
  {
    id: 3,
    image:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop',
    title: 'Running Shoes - Limited Edition Red',
    price: 65.0,
    originalPrice: 120.0,
    category: 'Fashion',
    location: 'Chicago, IL',
    rating: 4.3,
    reviews: 89,
    condition: 'Used'
  },
  {
    id: 4,
    image:
      'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&h=300&fit=crop',
    title: 'Polaroid Camera - Vintage Style Instant Camera',
    price: 75.0,
    category: 'Electronics',
    location: 'Miami, FL',
    rating: 4.7,
    reviews: 342,
    condition: 'New'
  }
]

const Home = () => {
  return (
    <>
      {/* ============================================
          HERO SECTION
      ============================================ */}

      <section className="hero-pixer">
        <div className="container-pixer">
          <Row className="align-items-center gy-5">

            {/* LEFT CONTENT */}
            <Col lg={6}>

              {/* TOP BADGE */}
              <div className="hero-badge-wrapper">
                <span className="badge-pixer">NEW</span>

                <span className="hero-badge-text">
                  Over 500,000 products available worldwide
                </span>
              </div>

              {/* TITLE */}
              <h1 className="hero-title">
                Buy & Sell <span>Anything</span>
                <br />
                Across the Globe
              </h1>

              {/* SUBTITLE */}
              <p className="hero-subtitle">
                Join millions of buyers and sellers discovering amazing
                products every day. Shop smarter, sell faster, and grow
                your marketplace business with PIXER.
              </p>

              {/* BUTTONS */}
              <div className="hero-buttons">

                <Button
                  as={Link}
                  to="/browse"
                  className="btn-pixer-accent border-0 text-decoration-none"
                >
                  Start Shopping
                </Button>

                <Button
                  as={Link}
                  to="/sell"
                  className="btn-pixer-outline-light text-decoration-none"
                >
                  Start Selling
                </Button>

              </div>

              {/* STATS */}
              <div className="hero-stats">

                <div>
                  <div className="hero-stat-number">2M+</div>
                  <div className="hero-stat-label">Active Users</div>
                </div>

                <div>
                  <div className="hero-stat-number">500K+</div>
                  <div className="hero-stat-label">Products</div>
                </div>

                <div>
                  <div className="hero-stat-number">50+</div>
                  <div className="hero-stat-label">Countries</div>
                </div>

              </div>
            </Col>

            {/* RIGHT IMAGE */}
            <Col lg={6}>

              <div className="hero-image-wrapper">

                <img
                  src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=700&h=550&fit=crop"
                  alt="Shopping"
                  className="hero-image"
                />

                {/* FLOATING CARD */}
                <div className="floating-card d-none d-md-flex">

                  <div className="floating-card-icon">
                    💰
                  </div>

                  <div>
                    <div className="floating-card-price">
                      $12,450
                    </div>

                    <div className="floating-card-text">
                      Seller earnings this month
                    </div>
                  </div>

                </div>

              </div>
            </Col>
          </Row>
        </div>
      </section>

      {/* ============================================
          CATEGORIES SECTION
      ============================================ */}

      <section className="section-padding bg-white">
        <div className="container-pixer">

          <div className="text-center mb-5">
            <h2 className="section-title">
              Browse Categories
            </h2>

            <p className="section-subtitle mx-auto">
              Find exactly what you're looking for across
              our most popular categories
            </p>
          </div>

          <Row className="g-4">

            {categories.map((cat, index) => (
              <Col key={index} xs={6} md={4} lg={2}>

                <Link
                  to={`/category/${cat.name.toLowerCase()}`}
                  className="text-decoration-none"
                >
                  <div className="category-card-pixer h-100">

                    <div className="category-icon-pixer">
                      {cat.icon}
                    </div>

                    <h6 className="category-name-pixer">
                      {cat.name}
                    </h6>

                    <span className="category-count-pixer">
                      {cat.count}
                    </span>

                  </div>
                </Link>

              </Col>
            ))}

          </Row>
        </div>
      </section>

      {/* ============================================
          FEATURED PRODUCTS
      ============================================ */}

      <section
        className="section-padding"
        style={{ background: 'var(--bg-primary)' }}
      >
        <div className="container-pixer">

          <div className="d-flex justify-content-between align-items-end mb-5 flex-wrap gap-3">

            <div>
              <h2 className="section-title">
                Featured Products
              </h2>

              <p className="section-subtitle mb-0">
                Handpicked deals just for you
              </p>
            </div>

            <Link
              to="/featured"
              className="btn-pixer-secondary text-decoration-none"
            >
              View All
            </Link>

          </div>

          <Row className="g-4">

            {featuredProducts.map((product) => (
              <Col key={product.id} sm={6} lg={3}>
                <ProductCard {...product} />
              </Col>
            ))}

          </Row>
        </div>
      </section>

      {/* ============================================
          WHY CHOOSE US
      ============================================ */}

      <section className="section-padding bg-white">
        <div className="container-pixer">

          <div className="text-center mb-5">
            <h2 className="section-title">
              Why Shop With PIXER
            </h2>

            <p className="section-subtitle mx-auto">
              A trusted marketplace designed for buyers and sellers worldwide
            </p>
          </div>

          <Row className="g-4">

            {[
              {
                icon: '⚡',
                title: 'Fast Delivery',
                desc: 'Quick and secure shipping on millions of products'
              },
              {
                icon: '🛡️',
                title: 'Secure Payments',
                desc: 'Protected transactions and trusted checkout process'
              },
              {
                icon: '💰',
                title: 'Best Deals',
                desc: 'Save more with exclusive offers and discounts'
              },
              {
                icon: '🌍',
                title: 'Global Marketplace',
                desc: 'Connect with buyers and sellers from around the world'
              }
            ].map((feature, index) => (
              <Col key={index} md={6} lg={3}>

                <div
                  className="p-4 rounded-4 h-100"
                  style={{
                    border: '2px solid var(--border-color)',
                    background: 'white'
                  }}
                >

                  <div className="fs-1 mb-3">
                    {feature.icon}
                  </div>

                  <h5
                    className="fw-bold mb-2"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {feature.title}
                  </h5>

                  <p
                    className="text-secondary mb-0"
                    style={{ fontSize: '0.95rem' }}
                  >
                    {feature.desc}
                  </p>

                </div>

              </Col>
            ))}

          </Row>
        </div>
      </section>

      {/* ============================================
          CTA SECTION
      ============================================ */}

      <section className="cta-pixer">

        <div
          className="container-pixer text-center position-relative"
          style={{ zIndex: 1 }}
        >

          <h2 className="cta-title">
            Ready to Start Selling?
          </h2>

          <p
            className="cta-subtitle mx-auto"
            style={{ maxWidth: '550px' }}
          >
            Join thousands of sellers earning money every day
            on the fastest growing marketplace platform.
          </p>

          <Button
            as={Link}
            to="/register"
            variant="light"
            size="lg"
            className="fw-bold px-5 py-3 rounded-pill"
            style={{ color: 'var(--primary)' }}
          >
            Create Free Account
          </Button>

        </div>
      </section>
    </>
  )
}

export default Home