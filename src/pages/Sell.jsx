import React from 'react'
import { Link } from 'react-router-dom'
import { Container, Row, Col, Card, Button, Badge } from 'react-bootstrap'

const features = [
  {
    icon: '💰',
    title: 'Keep 85% Earnings',
    desc: 'Industry-leading revenue share for every sale you make'
  },
  {
    icon: '🌍',
    title: 'Global Reach',
    desc: 'Sell to customers in 150+ countries worldwide'
  },
  {
    icon: '⚡',
    title: 'Instant Delivery',
    desc: 'Automated digital delivery to your customers'
  },
  {
    icon: '🛡️',
    title: 'Secure Payments',
    desc: 'Protected transactions with Stripe & Razorpay'
  },
  {
    icon: '📊',
    title: 'Real-time Analytics',
    desc: 'Track sales, earnings, and customer insights'
  },
  {
    icon: '🎨',
    title: 'Easy Upload',
    desc: 'Simple drag-and-drop product upload system'
  }
]

const steps = [
  {
    step: '01',
    title: 'Create Account',
    desc: 'Sign up as a seller in under 2 minutes'
  },
  {
    step: '02',
    title: 'Upload Products',
    desc: 'Add your digital assets with descriptions and pricing'
  },
  {
    step: '03',
    title: 'Start Earning',
    desc: 'Get paid instantly when customers purchase'
  }
]

const Sell = () => {
  return (
    <div className="sell-page">
      {/* Hero Section */}
      <section className="sell-hero">
        <Container>
          <Row className="align-items-center py-5">
            <Col lg={6} className="mb-5 mb-lg-0">
              <Badge bg="warning" className="mb-3 px-3 py-2 rounded-pill text-dark">👋 Become a Seller</Badge>
              <h1 className="sell-title">Turn Your Creativity Into Income</h1>
              <p className="sell-subtitle">
                Join 2,500+ creators earning from their digital assets on PIXER. 
                Set up your store in minutes and reach millions of buyers worldwide.
              </p>
              <div className="d-flex gap-3 flex-wrap">
                <Link to="/register" className="btn-pixer-accent text-decoration-none">
                  Start Selling Free
                </Link>
                <Link to="/browse" className="btn-pixer-outline-light text-decoration-none">
                  Explore Marketplace
                </Link>
              </div>
              <div className="d-flex gap-4 mt-4">
                <div>
                  <h4 className="fw-bold mb-0">$2.4M+</h4>
                  <small className="text-muted">Paid to sellers</small>
                </div>
                <div>
                  <h4 className="fw-bold mb-0">2,500+</h4>
                  <small className="text-muted">Active sellers</small>
                </div>
                <div>
                  <h4 className="fw-bold mb-0">150+</h4>
                  <small className="text-muted">Countries</small>
                </div>
              </div>
            </Col>
            <Col lg={6} className="text-center">
              <img 
                src="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=500&h=400&fit=crop" 
                alt="Seller Dashboard" 
                className="img-fluid rounded-4 shadow-lg"
              />
            </Col>
          </Row>
        </Container>
      </section>

      {/* How It Works */}
      <section className="section-padding bg-white">
        <Container>
          <div className="text-center mb-5">
            <h2 className="section-title">How It Works</h2>
            <p className="section-subtitle mx-auto">Start earning in 3 simple steps</p>
          </div>
          <Row className="g-4">
            {steps.map((item, index) => (
              <Col key={index} md={4}>
                <div className="text-center p-4">
                  <div className="step-number mb-3">{item.step}</div>
                  <h5 className="fw-bold mb-2">{item.title}</h5>
                  <p className="text-secondary mb-0">{item.desc}</p>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Features */}
      <section className="section-padding" style={{ background: 'var(--bg-primary)' }}>
        <Container>
          <div className="text-center mb-5">
            <h2 className="section-title">Why Sell on PIXER?</h2>
            <p className="section-subtitle mx-auto">Everything you need to succeed</p>
          </div>
          <Row className="g-4">
            {features.map((feature, index) => (
              <Col key={index} md={6} lg={4}>
                <Card className="h-100 border-0 shadow-sm p-4">
                  <div className="fs-1 mb-3">{feature.icon}</div>
                  <h5 className="fw-bold mb-2">{feature.title}</h5>
                  <p className="text-secondary mb-0">{feature.desc}</p>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Pricing */}
      <section className="section-padding bg-white">
        <Container>
          <div className="text-center mb-5">
            <h2 className="section-title">Simple Pricing</h2>
            <p className="section-subtitle mx-auto">No hidden fees, ever</p>
          </div>
          <Row className="justify-content-center g-4">
            <Col md={6} lg={5}>
              <Card className="pricing-card border-2 border-primary shadow-lg">
                <Card.Body className="p-5 text-center">
                  <h6 className="text-primary fw-bold mb-3">SELLER PLAN</h6>
                  <h2 className="display-4 fw-bold mb-4">Free</h2>
                  <p className="text-secondary mb-4">Start selling with zero upfront cost</p>
                  <ul className="list-unstyled text-start mb-4">
                    <li className="mb-2">✅ Unlimited product uploads</li>
                    <li className="mb-2">✅ 85% revenue share</li>
                    <li className="mb-2">✅ Instant payouts</li>
                    <li className="mb-2">✅ Analytics dashboard</li>
                    <li className="mb-2">✅ Priority support</li>
                  </ul>
                  <Link to="/register" className="btn-pixer-primary w-100 text-decoration-none">
                    Get Started Free
                  </Link>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* CTA */}
      <section className="section-padding" style={{ background: 'linear-gradient(135deg, #4F46E5, #06B6D4)' }}>
        <Container className="text-center text-white">
          <h2 className="fw-bold mb-3">Ready to Start Earning?</h2>
          <p className="lead mb-4 opacity-75">Join thousands of creators selling on PIXER today</p>
          <Link to="/register" className="btn btn-light btn-lg rounded-pill px-5 fw-bold" style={{ color: '#4F46E5' }}>
            Create Free Seller Account
          </Link>
        </Container>
      </section>
    </div>
  )
}

export default Sell