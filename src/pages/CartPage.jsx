import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './CartPage.css';

const formatNGN = (n) =>
  '₦' + Number(n).toLocaleString('en-NG');

export default function CartPage() {
  const { cartItems, removeItem, clearCart } = useCart();
  const [coupon, setCoupon] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);
  const [couponError, setCouponError] = useState('');
  const [checkingOut, setCheckingOut] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  // snapshot of items at checkout for success screen
  const [checkedOutItems, setCheckedOutItems] = useState([]);

  const subtotal = cartItems.reduce((acc, i) => acc + i.price, 0);
  const discount = couponApplied ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal - discount;

  const applyCoupon = () => {
    if (coupon.trim().toUpperCase() === 'IOT10') {
      setCouponApplied(true);
      setCouponError('');
    } else {
      setCouponApplied(false);
      setCouponError('Invalid coupon code. Try "IOT10" for 10% off.');
    }
  };

  const handleCheckout = () => {
    if (!cartItems.length) return;
    setCheckedOutItems([...cartItems]);
    setCheckingOut(true);
    setTimeout(() => {
      clearCart();
      setCheckingOut(false);
      setOrderPlaced(true);
    }, 1800);
  };

  if (orderPlaced) {
    return (
      <main className="cart-page">
        <section className="cart-hero">
          <div className="container">
            <h1>Shopping <span>Cart</span></h1>
          </div>
        </section>
        <section className="cart-order-success section">
          <div className="container">
            <div className="cart-success-card">
              <div className="cart-success-card__icon">
                <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
                  <circle cx="28" cy="28" r="28" fill="#eaf4d4"/>
                  <circle cx="28" cy="28" r="20" fill="#7fb413"/>
                  <path d="M18 28l7 7 13-14" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h2>Enrolment Confirmed!</h2>
              <p>
                You've successfully enrolled. Check your email for login instructions
                and access details for your courses.
              </p>
              <div className="cart-success-card__courses">
                {checkedOutItems.map((c) => (
                  <div key={c.id} className="cart-success-course">
                    <img src={c.image} alt={c.title} />
                    <span>{c.title}</span>
                  </div>
                ))}
              </div>
              <Link to="/courses" className="cart-cta-btn">
                Browse More Courses <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
              </Link>
            </div>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="cart-page">
      {/* Hero */}
      <section className="cart-hero">
        <div className="container">
          <p className="section-label">
            <svg width="14" height="14" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
              <path d="M14.4 14.4C13.401 14.4 12.6 15.201 12.6 16.2C12.6 16.6774 12.7896 17.1352 13.1272 17.4728C13.4648 17.8104 13.9226 18 14.4 18C14.8774 18 15.3352 17.8104 15.6728 17.4728C16.0104 17.1352 16.2 16.6774 16.2 16.2C16.2 15.201 15.39 14.4 14.4 14.4ZM0 0V1.8H1.8L5.04 8.631L3.816 10.836C3.681 11.088 3.6 11.385 3.6 11.7C3.6 12.1774 3.78964 12.6352 4.12721 12.9728C4.46477 13.3104 4.92261 13.5 5.4 13.5H16.2V11.7H5.778C5.71833 11.7 5.6611 11.6763 5.6189 11.6341C5.57671 11.5919 5.553 11.5347 5.553 11.475C5.553 11.43 5.562 11.394 5.58 11.367L6.39 9.9H13.095C13.77 9.9 14.364 9.522 14.67 8.973L17.892 3.15C17.955 3.006 18 2.853 18 2.7C18 2.4613 17.9052 2.23239 17.7364 2.0636C17.5676 1.89482 17.3387 1.8 17.1 1.8H3.789L2.943 0M5.4 14.4C4.401 14.4 3.6 15.201 3.6 16.2C3.6 16.6774 3.78964 17.1352 4.12721 17.4728C4.46477 17.8104 4.92261 18 5.4 18C5.87739 18 6.33523 17.8104 6.67279 17.4728C7.01036 17.1352 7.2 16.6774 7.2 16.2C7.2 15.201 6.39 14.4 5.4 14.4Z"/>
            </svg>
            Your Cart
          </p>
          <h1>Shopping <span>Cart</span></h1>
          <p className="cart-hero__sub">
            {cartItems.length
              ? `You have ${cartItems.length} course${cartItems.length > 1 ? 's' : ''} in your cart.`
              : 'Your cart is currently empty.'}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="cart-main section">
        <div className="container">
          {cartItems.length === 0 ? (
            <div className="cart-empty">
              <div className="cart-empty__icon">
                <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
                  <circle cx="32" cy="32" r="32" fill="#f4fae8"/>
                  <path d="M48 16H18.5l-2-8H10" stroke="#7fb413" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M18.5 16l4 22h22l4-22" stroke="#7fb413" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <circle cx="26" cy="50" r="3" fill="#7fb413"/>
                  <circle cx="40" cy="50" r="3" fill="#7fb413"/>
                </svg>
              </div>
              <h2>Your cart is empty</h2>
              <p>Looks like you haven't added any courses yet. Browse our catalogue and find the right prep for you.</p>
              <Link to="/courses" className="cart-cta-btn">
                Browse Courses <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
              </Link>
            </div>
          ) : (
            <div className="cart-layout">
              {/* Items */}
              <div className="cart-items">
                <div className="cart-items__header">
                  <span>{cartItems.length} Course{cartItems.length > 1 ? 's' : ''}</span>
                  <button
                    className="cart-clear-btn"
                    onClick={() => clearCart()}
                    aria-label="Remove all items"
                  >
                    Clear all
                  </button>
                </div>

                <ul className="cart-list">
                  {cartItems.map((item) => (
                    <li key={item.id} className="cart-item">
                      <div className="cart-item__img-wrap">
                        <img src={item.image} alt={item.title} />
                        {item.badge && (
                          <span className="cart-item__badge">{item.badge}</span>
                        )}
                      </div>
                      <div className="cart-item__body">
                        <p className="cart-item__category">{item.category}</p>
                        <h3 className="cart-item__title">{item.title}</h3>
                        <p className="cart-item__tutor">
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                          {item.tutor}
                        </p>
                        <div className="cart-item__meta">
                          <span>
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                            {item.duration}
                          </span>
                          <span>
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
                            {item.lessons} Lessons
                          </span>
                        </div>
                      </div>
                      <div className="cart-item__pricing">
                        <p className="cart-item__price">{formatNGN(item.price)}</p>
                        {item.originalPrice > item.price && (
                          <p className="cart-item__original">{formatNGN(item.originalPrice)}</p>
                        )}
                        <button
                          className="cart-item__remove"
                          onClick={() => removeItem(item.id)}
                          aria-label={`Remove ${item.title}`}
                        >
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/>
                          </svg>
                          Remove
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>

                {/* Continue shopping */}
                <Link to="/courses" className="cart-continue-link">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
                  Continue Shopping
                </Link>
              </div>

              {/* Summary */}
              <aside className="cart-summary">
                <div className="cart-summary__card">
                  <h2 className="cart-summary__title">Order Summary</h2>

                  {/* Coupon */}
                  <div className="cart-coupon">
                    <label htmlFor="coupon" className="cart-coupon__label">Have a coupon?</label>
                    <div className="cart-coupon__row">
                      <input
                        id="coupon"
                        type="text"
                        placeholder="Enter code"
                        value={coupon}
                        onChange={(e) => { setCoupon(e.target.value); setCouponError(''); }}
                        className={couponApplied ? 'cart-coupon__input--success' : ''}
                        aria-describedby="coupon-msg"
                      />
                      <button
                        onClick={applyCoupon}
                        disabled={!coupon.trim() || couponApplied}
                        className="cart-coupon__apply"
                      >
                        {couponApplied ? <><svg width="13" height="13" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M16.7 5.3a1 1 0 0 0-1.4 0L8 12.6 4.7 9.3a1 1 0 0 0-1.4 1.4l4 4a1 1 0 0 0 1.4 0l8-8a1 1 0 0 0 0-1.4z" fill="currentColor"/></svg> Applied</> : 'Apply'}
                      </button>
                    </div>
                    {couponError && <p id="coupon-msg" className="cart-coupon__error" role="alert">{couponError}</p>}
                    {couponApplied && <p id="coupon-msg" className="cart-coupon__success">Coupon applied — 10% off!</p>}
                  </div>

                  {/* Pricing breakdown */}
                  <div className="cart-summary__lines">
                    <div className="cart-summary__line">
                      <span>Subtotal ({cartItems.length} items)</span>
                      <span>{formatNGN(subtotal)}</span>
                    </div>
                    {couponApplied && (
                      <div className="cart-summary__line cart-summary__line--discount">
                        <span>Discount (10%)</span>
                        <span>−{formatNGN(discount)}</span>
                      </div>
                    )}
                    <div className="cart-summary__line">
                      <span>VAT (7.5%)</span>
                      <span>Included</span>
                    </div>
                  </div>

                  <div className="cart-summary__total">
                    <span>Total</span>
                    <span>{formatNGN(total)}</span>
                  </div>

                  <button
                    className={`cart-checkout-btn ${checkingOut ? 'cart-checkout-btn--loading' : ''}`}
                    onClick={handleCheckout}
                    disabled={checkingOut}
                  >
                    {checkingOut ? (
                      <span className="auth-spinner" aria-hidden="true" />
                    ) : (
                      <>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>
                        Proceed to Checkout
                      </>
                    )}
                  </button>

                  <div className="cart-summary__trust">
                    <div className="cart-trust-item">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                      <span>Secure &amp; encrypted payment</span>
                    </div>
                    <div className="cart-trust-item">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg>
                      <span>Instant access after enrolment</span>
                    </div>
                    <div className="cart-trust-item">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                      <span>24-hour money-back guarantee</span>
                    </div>
                  </div>
                </div>

                {/* You might also like */}
                <div className="cart-related">
                  <h3 className="cart-related__title">You might also like</h3>
                  <div className="cart-related__list">
                    <a href="/courses" className="cart-related__item">
                      <img src="/images/Rectangle-512-min.webp" alt="ACCA Premium" />
                      <div>
                        <p className="cart-related__item-title">ACCA Premium Plan</p>
                        <p className="cart-related__item-price">₦55,000</p>
                      </div>
                    </a>
                    <a href="/courses" className="cart-related__item">
                      <img src="/images/image-5-min.webp" alt="CITN" />
                      <div>
                        <p className="cart-related__item-title">CITN Exam Bundle</p>
                        <p className="cart-related__item-price">₦30,000</p>
                      </div>
                    </a>
                  </div>
                </div>
              </aside>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
