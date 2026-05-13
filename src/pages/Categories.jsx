import React from 'react'
import { Link } from 'react-router-dom'
import { Container, Row, Col, Card, Badge } from 'react-bootstrap'

const categories = [
  {
    id: 1,
    name: 'Templates',
    icon: '🎨',
    description: 'Website templates, landing pages, admin dashboards',
    count: '2,450',
    color: 'from-pink-500 to-rose-500',
    image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=400&h=250&fit=crop'
  },
  {
    id: 2,
    name: 'UI Kits',
    icon: '🧩',
    description: 'Figma, Sketch, Adobe XD design systems',
    count: '1,820',
    color: 'from-purple-500 to-indigo-500',
    image: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=400&h=250&fit=crop'
  },
  {
    id: 3,
    name: 'Source Code',
    icon: '💻',
    description: 'React, Vue, Next.js starter templates',
    count: '3,200',
    color: 'from-blue-500 to-cyan-500',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=250&fit=crop'
  },
  {
    id: 4,
    name: 'Graphics',
    icon: '🖼️',
    description: 'Icons, illustrations, 3D assets, mockups',
    count: '5,100',
    color: 'from-green-500 to-emerald-500',
    image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=400&h=250&fit=crop'
  },
  {
    id: 5,
    name: 'eBooks',
    icon: '📚',
    description: 'Programming, design, business guides',
    count: '980',
    color: 'from-yellow-500 to-amber-500',
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=250&fit=crop'
  },
  {
    id: 6,
    name: 'Courses',
    icon: '🎓',
    description: 'Video tutorials, online learning materials',
    count: '450',
    color: 'from-red-500 to-orange-500',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=250&fit=crop'
  },
  {
    id: 7,
    name: 'Plugins',
    icon: '🔌',
    description: 'WordPress, Shopify, browser extensions',
    count: '1,200',
    color: 'from-teal-500 to-cyan-500',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop'
  },
  {
    id: 8,
    name: 'Fonts',
    icon: '🔤',
    description: 'Premium typefaces, font families',
    count: '890',
    color: 'from-violet-500 to-purple-500',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=250&fit=crop'
  }
]

const Categories = () => {
  return (
    <div className="categories-page">
      {/* Hero Header */}
      <section className="categories-hero">
        <Container>
          <div className="text-center py-5">
            <h1 className="categories-title">Browse Categories</h1>
            <p className="categories-subtitle">
              Explore our curated collection of digital assets across 8 categories
            </p>
          </div>
        </Container>
      </section>

      {/* Categories Grid */}
      <section className="section-padding bg-white">
        <Container>
          <Row className="g-4">
            {categories.map((category) => (
              <Col key={category.id} md={6} lg={3}>
                <Link to={`/category/${category.name.toLowerCase().replace(' ', '-')}`} className="text-decoration-none">
                  <Card className="category-card-pixer h-100 border-0 shadow-sm">
                    <div className="category-image-wrapper">
                      <Card.Img variant="top" src={category.image} className="category-image" />
                      <div className="category-overlay">
                        <span className="category-emoji">{category.icon}</span>
                      </div>
                    </div>
                    <Card.Body className="p-4">
                      <div className="d-flex justify-content-between align-items-center mb-2">
                        <h5 className="category-name mb-0">{category.name}</h5>
                        <Badge bg="primary" className="rounded-pill">{category.count}</Badge>
                      </div>
                      <p className="category-desc text-secondary mb-0">{category.description}</p>
                    </Card.Body>
                  </Card>
                </Link>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* Stats Section */}
      <section className="section-padding" style={{ background: 'var(--bg-primary)' }}>
        <Container>
          <Row className="text-center g-4">
            {[
              { number: '15,000+', label: 'Digital Assets' },
              { number: '2,500+', label: 'Creators' },
              { number: '50,000+', label: 'Happy Customers' },
              { number: '4.9/5', label: 'Average Rating' }
            ].map((stat, index) => (
              <Col key={index} sm={6} lg={3}>
                <div className="p-4 rounded-4 bg-white shadow-sm">
                  <h3 className="fw-bold text-primary mb-1">{stat.number}</h3>
                  <p className="text-secondary mb-0">{stat.label}</p>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>
    </div>
  )
}

export default Categories