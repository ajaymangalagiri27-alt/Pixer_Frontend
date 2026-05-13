import React from 'react'
import { Link } from 'react-router-dom'

const ProductCard = ({ 
  id, 
  image, 
  title, 
  price, 
  originalPrice, 
  category, 
  location, 
  rating, 
  reviews, 
  condition = 'New'
}) => {
  const discount = originalPrice ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0

  return (
    <div className="product-card-pixer">
      {/* Image */}
      <div className="product-image-wrapper">
        <img src={image} alt={title} className="product-image-pixer" />
        
        {/* Badges */}
        <div className="position-absolute top-0 start-0 p-3 d-flex gap-2">
          {discount > 0 && (
            <span className="discount-badge">-{discount}%</span>
          )}
          <span className={`badge-pixer ${condition === 'New' ? 'badge-pixer-success' : 'badge-pixer-warning'}`}>
            {condition}
          </span>
        </div>

        {/* Wishlist */}
        <button className="position-absolute top-0 end-0 m-3 rounded-circle border-0 d-flex align-items-center justify-content-center"
                style={{ width: '36px', height: '36px', background: 'rgba(255,255,255,0.9)', cursor: 'pointer' }}>
          <svg width="16" height="16" fill="none" stroke="#EF4444" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
          </svg>
        </button>
      </div>

      {/* Body */}
      <div className="product-body-pixer">
        <div className="product-meta-pixer">
          <span className="badge-pixer">{category}</span>
          <small className="text-muted d-flex align-items-center gap-1">
            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
            {location}
          </small>
        </div>

        <h5 className="product-title-pixer">{title}</h5>

        {/* Rating */}
        <div className="d-flex align-items-center gap-1 mb-2">
          <div className="d-flex text-warning">
            {[...Array(5)].map((_, i) => (
              <svg key={i} width="14" height="14" fill={i < Math.floor(rating) ? "#F59E0B" : "none"} stroke="#F59E0B" strokeWidth="1.5" viewBox="0 0 24 24">
                <path d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"/>
              </svg>
            ))}
          </div>
          <small className="text-muted">({reviews})</small>
        </div>

        {/* Price & Action */}
        <div className="product-footer-pixer">
          <div>
            <span className="price-pixer">${price}</span>
            {originalPrice && (
              <span className="price-pixer-original ms-2">${originalPrice}</span>
            )}
          </div>
          <Link to={`/product/${id}`} className="btn btn-sm btn-pixer-primary py-2 px-3">
            View
          </Link>
        </div>
      </div>
    </div>
  )
}

export default ProductCard