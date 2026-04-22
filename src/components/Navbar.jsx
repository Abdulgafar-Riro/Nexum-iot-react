import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { navLinks } from '../data/siteData';
import { useCart } from '../context/CartContext';
import './Navbar.css';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const location = useLocation();
  const { count } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setOpenDropdown(null);
  }, [location]);

  const isInternal = (href) => href.startsWith('/') && !href.startsWith('//');

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`} role="navigation" aria-label="Main navigation">
      <div className="container navbar__inner">

        <Link to="/" className="navbar__logo" aria-label="ICAN Online Tutors Home">
          <img
            src="/images/cropped-8282b546dda9ec05515966ba0fe3e5d1_1_-removebg-preview-1-min.webp"
            alt="ICAN Online Tutors"
          />
        </Link>

        <ul
          id="navbar-menu"
          className={`navbar__links ${menuOpen ? 'navbar__links--open' : ''}`}
          role="menubar"
        >
          {navLinks.map((link) =>
            link.children ? (
              <li
                key={link.label}
                className={`navbar__item navbar__item--dropdown ${openDropdown === link.label ? 'navbar__item--active' : ''}`}
                onMouseEnter={() => !menuOpen && setOpenDropdown(link.label)}
                onMouseLeave={() => !menuOpen && setOpenDropdown(null)}
                role="none"
              >
                <button
                  className="navbar__link navbar__link--trigger"
                  aria-haspopup="true"
                  aria-expanded={openDropdown === link.label}
                  onClick={() => setOpenDropdown(openDropdown === link.label ? null : link.label)}
                  role="menuitem"
                >
                  {link.label}
                  <svg width="10" height="6" viewBox="0 0 10 6" fill="currentColor" aria-hidden="true">
                    <path d="M5 6L0 0h10z" />
                  </svg>
                </button>
                <ul className="navbar__dropdown" role="menu">
                  {link.children.map((child) => (
                    <li key={child.label} role="none">
                      {isInternal(child.href) ? (
                        <Link to={child.href} className="navbar__dropdown-link" role="menuitem">
                          {child.label}
                        </Link>
                      ) : (
                        <a href={child.href} className="navbar__dropdown-link" target="_blank" rel="noreferrer" role="menuitem">
                          {child.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </li>
            ) : (
              <li key={link.label} className="navbar__item" role="none">
                {isInternal(link.href) ? (
                  <NavLink
                    to={link.href}
                    className={({ isActive }) => `navbar__link${isActive ? ' navbar__link--active' : ''}`}
                    role="menuitem"
                  >
                    {link.label}
                  </NavLink>
                ) : (
                  <a href={link.href} className="navbar__link" target="_blank" rel="noreferrer" role="menuitem">
                    {link.label}
                  </a>
                )}
              </li>
            )
          )}
        </ul>

        <div className="navbar__actions">
          <Link to="/cart" className="navbar__icon" aria-label={`Cart (${count} items)`}>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M14.4 14.4C13.401 14.4 12.6 15.201 12.6 16.2C12.6 16.6774 12.7896 17.1352 13.1272 17.4728C13.4648 17.8104 13.9226 18 14.4 18C14.8774 18 15.3352 17.8104 15.6728 17.4728C16.0104 17.1352 16.2 16.6774 16.2 16.2C16.2 15.201 15.39 14.4 14.4 14.4ZM0 0V1.8H1.8L5.04 8.631L3.816 10.836C3.681 11.088 3.6 11.385 3.6 11.7C3.6 12.1774 3.78964 12.6352 4.12721 12.9728C4.46477 13.3104 4.92261 13.5 5.4 13.5H16.2V11.7H5.778C5.71833 11.7 5.6611 11.6763 5.6189 11.6341C5.57671 11.5919 5.553 11.5347 5.553 11.475C5.553 11.43 5.562 11.394 5.58 11.367L6.39 9.9H13.095C13.77 9.9 14.364 9.522 14.67 8.973L17.892 3.15C17.955 3.006 18 2.853 18 2.7C18 2.4613 17.9052 2.23239 17.7364 2.0636C17.5676 1.89482 17.3387 1.8 17.1 1.8H3.789L2.943 0M5.4 14.4C4.401 14.4 3.6 15.201 3.6 16.2C3.6 16.6774 3.78964 17.1352 4.12721 17.4728C4.46477 17.8104 4.92261 18 5.4 18C5.87739 18 6.33523 17.8104 6.67279 17.4728C7.01036 17.1352 7.2 16.6774 7.2 16.2C7.2 15.201 6.39 14.4 5.4 14.4Z" fill="rgb(109, 109, 109)"/>
            </svg>
            {count > 0 && (
              <span className="navbar__cart-badge" aria-hidden="true">{count}</span>
            )}
          </Link>

          <Link to="/login" className="navbar__auth-link" aria-label="Login">
            <svg aria-hidden="true" width="15" height="15" viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg">
              <path d="M224 256c70.7 0 128-57.3 128-128S294.7 0 224 0 96 57.3 96 128s57.3 128 128 128zm89.6 32h-16.7c-22.2 10.2-46.9 16-72.9 16s-50.6-5.8-72.9-16h-16.7C60.2 288 0 348.2 0 422.4V464c0 26.5 21.5 48 48 48h352c26.5 0 48-21.5 48-48v-41.6c0-74.2-60.2-134.4-134.4-134.4z" fill="rgb(109, 109, 109)"/>
            </svg>
            <span className="navbar__auth-text">Login</span>
          </Link>

          <Link to="/signup" className="navbar__auth-link navbar__auth-link--signup btn btn-primary" aria-label="Sign Up">
            <svg aria-hidden="true" width="15" height="15" viewBox="0 0 576 512" xmlns="http://www.w3.org/2000/svg">
              <path d="M218.17 424.14c-2.95-5.92-8.09-6.52-10.17-6.52s-7.22.59-10.02 6.19l-7.67 15.34c-6.37 12.78-25.03 11.37-29.48-2.09L144 386.59l-10.61 31.88c-5.89 17.66-22.38 29.53-41 29.53H80c-8.84 0-16-7.16-16-16s7.16-16 16-16h12.39c4.83 0 9.11-3.08 10.64-7.66l18.19-54.64c3.3-9.81 12.44-16.41 22.78-16.41s19.48 6.59 22.77 16.41l13.88 41.64c19.75-16.19 54.06-9.7 66 14.16 1.89 3.78 5.49 5.95 9.36 6.26v-82.12l128-127.09V160H248c-13.2 0-24-10.8-24-24V0H24C10.7 0 0 10.7 0 24v464c0 13.3 10.7 24 24 24h336c13.3 0 24-10.7 24-24v-40l-128-.11c-16.12-.31-30.58-9.28-37.83-23.75zM384 121.9c0-6.3-2.5-12.4-7-16.9L279.1 7c-4.5-4.5-10.6-7-17-7H256v128h128v-6.1zm-96 225.06V416h68.99l161.68-162.78-67.88-67.88L288 346.96zm280.54-179.63l-31.87-31.87c-9.94-9.94-26.07-9.94-36.01 0l-27.25 27.25 67.88 67.88 27.25-27.25c9.95-9.94 9.95-26.07 0-36.01z" fill="currentColor"/>
            </svg>
            <span className="navbar__auth-text">Sign up</span>
          </Link>
        </div>

        <button
          className={`navbar__burger ${menuOpen ? 'navbar__burger--open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="navbar-menu"
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>

      </div>
    </nav>
  );
}
