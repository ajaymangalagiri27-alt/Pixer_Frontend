import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  const footerLinks = {
    product: [
      { label: 'Features', to: '/features' },
      { label: 'Pricing', to: '/pricing' },
      { label: 'API', to: '/api' },
      { label: 'Integrations', to: '/integrations' }
    ],
    company: [
      { label: 'About Us', to: '/about' },
      { label: 'Careers', to: '/careers' },
      { label: 'Blog', to: '/blog' },
      { label: 'Press Kit', to: '/press' }
    ],
    support: [
      { label: 'Help Center', to: '/help' },
      { label: 'Community', to: '/community' },
      { label: 'Contact Us', to: '/contact' },
      { label: 'Status', to: '/status' }
    ],
    legal: [
      { label: 'Privacy Policy', to: '/privacy' },
      { label: 'Terms of Service', to: '/terms' },
      { label: 'Cookie Policy', to: '/cookies' },
      { label: 'Licenses', to: '/licenses' }
    ]
  }

  return (
    <footer className="footer-pixer">
      <div className="container-pixer">
        
        {/* Top Section - Brand + Link Columns */}
        <div className="footer-top">
          
          {/* Brand Column */}
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <rect width="32" height="32" rx="8" fill="url(#footer-logo-gradient)"/>
                <path d="M8 20L14 10L20 20H8Z" fill="white"/>
                <path d="M18 20L24 10L24 20H18Z" fill="white" opacity="0.5"/>
                <defs>
                  <linearGradient id="footer-logo-gradient" x1="0" y1="0" x2="32" y2="32">
                    <stop stopColor="#4F46E5"/>
                    <stop offset="1" stopColor="#06B6D4"/>
                  </linearGradient>
                </defs>
              </svg>
              <span>PIXER</span>
            </Link>
            <p className="footer-desc">
              The leading digital marketplace for templates, source codes, UI kits, graphics, and digital assets.
            </p>
            <div className="footer-social">
              {['twitter', 'github', 'discord', 'youtube'].map((social) => (
                <a key={social} href={`#${social}`} className="social-icon">
                  <span>
                    {social === 'twitter' && '🐦'}
                    {social === 'github' && '🐙'}
                    {social === 'discord' && '💬'}
                    {social === 'youtube' && '▶️'}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns - Horizontal Layout */}
          <div className="footer-links-grid">
            <div className="footer-column">
              <h5 className="footer-title">Product</h5>
              {footerLinks.product.map((link) => (
                <Link key={link.to} to={link.to} className="footer-link-pixer">
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="footer-column">
              <h5 className="footer-title">Company</h5>
              {footerLinks.company.map((link) => (
                <Link key={link.to} to={link.to} className="footer-link-pixer">
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="footer-column">
              <h5 className="footer-title">Support</h5>
              {footerLinks.support.map((link) => (
                <Link key={link.to} to={link.to} className="footer-link-pixer">
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="footer-column">
              <h5 className="footer-title">Legal</h5>
              {footerLinks.legal.map((link) => (
                <Link key={link.to} to={link.to} className="footer-link-pixer">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="footer-bottom">
          <p>© 2026 PIXER. All rights reserved. Built with 💜 for creators.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer