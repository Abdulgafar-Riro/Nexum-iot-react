import React, { useState, useEffect } from 'react';
import { navLinks } from '../data/siteData';
import './Navbar.css';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a href="/" className="navbar__logo">
          <img src="/images/cropped-8282b546dda9ec05515966ba0fe3e5d1_1_-removebg-preview-1-min.webp" alt="ICAN Online Tutors" />
        </a>

        <ul className={`navbar__links ${menuOpen ? 'navbar__links--open' : ''}`}>
          {navLinks.map((link) =>
            link.children ? (
              <li
                key={link.label}
                className={`navbar__item navbar__item--dropdown ${openDropdown === link.label ? 'navbar__item--active' : ''}`}
                onMouseEnter={() => setOpenDropdown(link.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  className="navbar__link navbar__link--trigger"
                  onClick={() => setOpenDropdown(openDropdown === link.label ? null : link.label)}
                >
                  {link.label}
                  <svg width="10" height="6" viewBox="0 0 10 6" fill="currentColor">
                    <path d="M5 6L0 0h10z"/>
                  </svg>
                </button>
                <ul className="navbar__dropdown">
                  {link.children.map((child) => (
                    <li key={child.label}>
                      <a href={child.href} className="navbar__dropdown-link" target={child.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                        {child.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </li>
            ) : (
              <li key={link.label} className="navbar__item">
                <a href={link.href} className="navbar__link" target={link.href.startsWith('http') && !link.href.includes('icanonlinetutors.com') ? '_blank' : undefined} rel="noreferrer">
                  {link.label}
                </a>
              </li>
            )
          )}
        </ul>

        <div className="navbar__actions">
          <a href="https://icanonlinetutors.com/app/cart" className="navbar__icon" aria-label="Cart">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M14.4 14.4C13.401 14.4 12.6 15.201 12.6 16.2C12.6 16.6774 12.7896 17.1352 13.1272 17.4728C13.4648 17.8104 13.9226 18 14.4 18C14.8774 18 15.3352 17.8104 15.6728 17.4728C16.0104 17.1352 16.2 16.6774 16.2 16.2C16.2 15.201 15.39 14.4 14.4 14.4ZM0 0V1.8H1.8L5.04 8.631L3.816 10.836C3.681 11.088 3.6 11.385 3.6 11.7C3.6 12.1774 3.78964 12.6352 4.12721 12.9728C4.46477 13.3104 4.92261 13.5 5.4 13.5H16.2V11.7H5.778C5.71833 11.7 5.6611 11.6763 5.6189 11.6341C5.57671 11.5919 5.553 11.5347 5.553 11.475C5.553 11.43 5.562 11.394 5.58 11.367L6.39 9.9H13.095C13.77 9.9 14.364 9.522 14.67 8.973L17.892 3.15C17.955 3.006 18 2.853 18 2.7C18 2.4613 17.9052 2.23239 17.7364 2.0636C17.5676 1.89482 17.3387 1.8 17.1 1.8H3.789L2.943 0M5.4 14.4C4.401 14.4 3.6 15.201 3.6 16.2C3.6 16.6774 3.78964 17.1352 4.12721 17.4728C4.46477 17.8104 4.92261 18 5.4 18C5.87739 18 6.33523 17.8104 6.67279 17.4728C7.01036 17.1352 7.2 16.6774 7.2 16.2C7.2 15.201 6.39 14.4 5.4 14.4Z" fill="#2d2d2d"/>
            </svg>
          </a>
          <a href="https://icanonlinetutors.com/app/login" className="btn btn-outline" style={{padding: '8px 18px', fontSize: '13px'}}>Login</a>
          <a href="https://icanonlinetutors.com/app/signup" className="btn btn-primary" style={{padding: '8px 18px', fontSize: '13px'}}>Sign Up</a>
        </div>

        <button
          className={`navbar__burger ${menuOpen ? 'navbar__burger--open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span/><span/><span/>
        </button>
      </div>
    </nav>
  );
}
