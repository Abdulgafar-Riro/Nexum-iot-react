import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './LoginPage.css';

export default function LoginPage() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!formData.email) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) e.email = 'Enter a valid email';
    if (!formData.password) e.password = 'Password is required';
    else if (formData.password.length < 6) e.password = 'Password must be at least 6 characters';
    return e;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    setTimeout(() => { setLoading(false); setSubmitted(true); }, 1400);
  };

  return (
    <main className="auth-page login-page">
      <div className="auth-page__split">

        {/* Left panel */}
        <div className="auth-page__panel auth-page__panel--brand">
          <div className="auth-brand__inner">
            <img
              src="/images/cropped-8282b546dda9ec05515966ba0fe3e5d1_1_-removebg-preview-1-min.webp"
              alt="ICAN Online Tutors"
              className="auth-brand__logo"
            />
            <h2 className="auth-brand__headline">
              Welcome back to your <span>learning journey</span>
            </h2>
            <p className="auth-brand__sub">
              Access thousands of ICAN, ATS and ACCA exam prep resources curated by Nigeria's best accounting tutors.
            </p>
            <ul className="auth-brand__bullets">
              <li>
                <span className="auth-brand__bullet-icon"><svg width="14" height="14" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M16.7 5.3a1 1 0 0 0-1.4 0L8 12.6 4.7 9.3a1 1 0 0 0-1.4 1.4l4 4a1 1 0 0 0 1.4 0l8-8a1 1 0 0 0 0-1.4z" fill="#7fb413"/></svg></span>
                Live &amp; recorded video lectures
              </li>
              <li>
                <span className="auth-brand__bullet-icon"><svg width="14" height="14" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M16.7 5.3a1 1 0 0 0-1.4 0L8 12.6 4.7 9.3a1 1 0 0 0-1.4 1.4l4 4a1 1 0 0 0 1.4 0l8-8a1 1 0 0 0 0-1.4z" fill="#7fb413"/></svg></span>
                Certified, experienced tutors
              </li>
              <li>
                <span className="auth-brand__bullet-icon"><svg width="14" height="14" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M16.7 5.3a1 1 0 0 0-1.4 0L8 12.6 4.7 9.3a1 1 0 0 0-1.4 1.4l4 4a1 1 0 0 0 1.4 0l8-8a1 1 0 0 0 0-1.4z" fill="#7fb413"/></svg></span>
                Study on any device, anytime
              </li>
              <li>
                <span className="auth-brand__bullet-icon"><svg width="14" height="14" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M16.7 5.3a1 1 0 0 0-1.4 0L8 12.6 4.7 9.3a1 1 0 0 0-1.4 1.4l4 4a1 1 0 0 0 1.4 0l8-8a1 1 0 0 0 0-1.4z" fill="#7fb413"/></svg></span>
                95%+ student pass rate
              </li>
            </ul>
            <div className="auth-brand__badge">
              <img src="/images/Deloitte-Touche-Tohmatsu-01-150x150.png" alt="Deloitte" />
              <img src="/images/kpmg_logo-150x150.jpeg" alt="KPMG" />
              <img src="/images/ICAN-LOGO-2-300x158.png" alt="ICAN" />
              <img src="/images/accalogo-freelogovectors.net_-1-300x158.png" alt="ACCA" />
            </div>
          </div>
        </div>

        {/* Right panel — form */}
        <div className="auth-page__panel auth-page__panel--form">
          <div className="auth-form-wrap">
            {submitted ? (
              <div className="auth-success">
                <div className="auth-success__icon">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="12" fill="#7fb413" />
                    <path d="M7 12.5l3.5 3.5 6.5-7" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3>Login Successful!</h3>
                <p>Redirecting you to your dashboard…</p>
              </div>
            ) : (
              <>
                <div className="auth-form-header">
                  <h1>Sign in to your account</h1>
                  <p>
                    Don't have an account?{' '}
                    <Link to="/signup" className="auth-link">Create one free</Link>
                  </p>
                </div>

                <a href="https://icanonlinetutors.com/app/login" className="auth-social-btn" aria-label="Continue with Google">
                  <svg width="18" height="18" viewBox="0 0 48 48">
                    <path fill="#FFC107" d="M43.6 20H24v8h11.3c-1.6 4.6-6 8-11.3 8-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.7 1.1 7.8 2.9l5.7-5.7C33.7 6 29.1 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.7-.4-4z"/>
                    <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.4 15.1 18.9 12 24 12c3 0 5.7 1.1 7.8 2.9l5.7-5.7C33.7 6 29.1 4 24 4 16.3 4 9.7 8.4 6.3 14.7z"/>
                    <path fill="#4CAF50" d="M24 44c5 0 9.6-1.9 13-5l-6-5.2c-2 1.4-4.5 2.2-7 2.2-5.2 0-9.6-3.4-11.2-8l-6.5 5C7.8 39.5 15.3 44 24 44z"/>
                    <path fill="#1976D2" d="M43.6 20H24v8h11.3c-.7 2-2 3.8-3.7 5l6 5.2c3.5-3.3 5.4-8 5.4-13.2 0-1.3-.1-2.7-.4-4z"/>
                  </svg>
                  Continue with Google
                </a>

                <div className="auth-divider"><span>or sign in with email</span></div>

                <form className="auth-form" onSubmit={handleSubmit} noValidate>
                  <div className={`auth-field ${errors.email ? 'auth-field--error' : ''}`}>
                    <label htmlFor="login-email">Email Address</label>
                    <div className="auth-field__input-wrap">
                      <svg className="auth-field__icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
                      </svg>
                      <input
                        id="login-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={handleChange}
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? 'login-email-err' : undefined}
                      />
                    </div>
                    {errors.email && <span id="login-email-err" className="auth-field__error" role="alert">{errors.email}</span>}
                  </div>

                  <div className={`auth-field ${errors.password ? 'auth-field--error' : ''}`}>
                    <label htmlFor="login-password">
                      Password
                      <Link to="/forgot-password" className="auth-field__forgot">Forgot password?</Link>
                    </label>
                    <div className="auth-field__input-wrap">
                      <svg className="auth-field__icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                      </svg>
                      <input
                        id="login-password"
                        name="password"
                        type={showPassword ? 'text' : 'password'}
                        autoComplete="current-password"
                        placeholder="Enter your password"
                        value={formData.password}
                        onChange={handleChange}
                        aria-invalid={!!errors.password}
                        aria-describedby={errors.password ? 'login-pw-err' : undefined}
                      />
                      <button
                        type="button"
                        className="auth-field__toggle"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                      >
                        {showPassword ? (
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                        ) : (
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                        )}
                      </button>
                    </div>
                    {errors.password && <span id="login-pw-err" className="auth-field__error" role="alert">{errors.password}</span>}
                  </div>

                  <button
                    type="submit"
                    className={`auth-submit-btn ${loading ? 'auth-submit-btn--loading' : ''}`}
                    disabled={loading}
                  >
                    {loading ? (
                      <span className="auth-spinner" aria-hidden="true" />
                    ) : (
                      <>Sign In <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></>
                    )}
                  </button>
                </form>

                <p className="auth-terms">
                  By signing in, you agree to our{' '}
                  <a href="https://icanonlinetutors.com" target="_blank" rel="noreferrer">Terms of Service</a>{' '}
                  and{' '}
                  <a href="https://icanonlinetutors.com" target="_blank" rel="noreferrer">Privacy Policy</a>.
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
