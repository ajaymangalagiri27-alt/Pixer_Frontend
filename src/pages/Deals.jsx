import React from 'react'
import { Link } from 'react-router-dom'
import { Container, Row, Col, ProgressBar } from 'react-bootstrap'
import ProductCard from '../components/ProductCard'

const dealProducts = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=300&fit=crop',
    title: 'SaaS Dashboard UI Kit - Figma & React Components',
    price: 29.99,
    originalPrice: 89.99,
    category: 'UI Kits',
    location: 'Global',
    rating: 4.8,
    reviews: 256,
    condition: 'New',
    discount: 67,
    endsIn: '2 days',
    sold: 45
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=300&fit=crop',
    title: 'E-Commerce React Starter Kit with Next.js 14',
    price: 39.00,
    originalPrice: 129.00,
    category: 'Source Code',
    location: 'Global',
    rating: 4.9,
    reviews: 412,
    condition: 'New',
    discount: 70,
    endsIn: '5 days',
    sold: 78
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=400&h=300&fit=crop',
    title: '3D Icon Pack - 500+ Customizable Icons',
    price: 15.00,
    originalPrice: 59.00,
    category: 'Graphics',
    location: 'Global',
    rating: 4.7,
    reviews: 189,
    condition: 'New',
    discount: 75,
    endsIn: '1 day',
    sold: 92
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=300&fit=crop',
    title: 'Full Stack Developer Course - 2026 Edition',
    price: 49.00,
    originalPrice: 199.00,
    category: 'Courses',
    location: 'Global',
    rating: 4.9,
    reviews: 892,
    condition: 'New',
    discount: 75,
    endsIn: '3 days',
    sold: 156
  },
  {
    id: 5,
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop',
    title: 'Premium Admin Dashboard Template - 50+ Pages',
    price: 19.99,
    originalPrice: 79.99,
    category: 'Templates',
    location: 'Global',
    rating: 4.6,
    reviews: 156,
    condition: 'New',
    discount: 75,
    endsIn: '4 days',
    sold: 34
  },
  {
    id: 6,
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=300&fit=crop',
    title: 'Complete Web Design Bundle - 20 eBooks',
    price: 24.00,
    originalPrice: 99.00,
    category: 'eBooks',
    location: 'Global',
    rating: 4.8,
    reviews: 324,
    condition: 'New',
    discount: 76,
    endsIn: '6 days',
    sold: 67
  }
]

const Deals = () => {
  return (
    <div className="deals-page">
      {/* Hero Header */}
      <section className="deals-hero">
        <Container>
          <div className="text-center py-5">
            <span className="badge bg-danger mb-3 px-3 py-2 rounded-pill">🔥 LIMITED TIME</span>
            <h1 className="deals-title">Hot Deals</h1>
            <p className="deals-subtitle">
              Up to 75% off on premium digital assets. Grab them before they're gone!
            </p>
          </div>
        </Container>
      </section>

      {/* Deals Grid */}
      <section className="section-padding bg-white">
        <Container>
          <Row className="g-4">
            {dealProducts.map((product) => (
              <Col key={product.id} sm={6} lg={4}>
                <div className="deal-card-wrapper">
                  {/* Timer Badge - Only this badge, no duplicate discount */}
                  <div className="deal-timer-badge">
                    ⏰ Ends in {product.endsIn}
                  </div>
                  
                  <ProductCard {...product} />
                  
                  {/* Progress Bar */}
                  <div className="deal-progress">
                    <small className="text-danger fw-bold">🔥 {product.sold} sold in last 24h</small>
                    <ProgressBar 
                      variant="danger" 
                      now={Math.min(product.sold * 2, 90)} 
                      className="mt-1" 
                      style={{ height: '6px' }}
                    />
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Newsletter CTA */}
      <section className="section-padding" style={{ background: 'linear-gradient(135deg, #4F46E5, #06B6D4)' }}>
        <Container className="text-center text-white">
          <h2 className="fw-bold mb-3">Never Miss a Deal</h2>
          <p className="mb-4 opacity-75">Subscribe to get notified about new discounts and exclusive offers</p>
          <div className="d-flex gap-2 justify-content-center flex-wrap">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="form-control rounded-pill px-4 py-3" 
              style={{ maxWidth: '350px', border: 'none' }}
            />
            <button className="btn btn-light rounded-pill px-4 py-3 fw-bold" style={{ color: '#4F46E5' }}>
              Subscribe
            </button>
          </div>
        </Container>
      </section>
    </div>
  )
}

export default Deals