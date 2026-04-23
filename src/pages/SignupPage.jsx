import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './LoginPage.css';
import './SignupPage.css';

export default function SignupPage() {
  const [step, setStep] = useState(1); // 2-step form
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    password: '', confirmPassword: '', examType: '', agreeTerms: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const examOptions = [
    { value: 'ican', label: 'ICAN Examination' },
    { value: 'ats', label: 'ATS Examination' },
    { value: 'acca', label: 'ACCA Examination' },
    { value: 'citn', label: 'CITN Examination' },
    { value: 'other', label: 'Other / Not sure yet' },
  ];

  const validateStep1 = () => {
    const e = {};
    if (!formData.firstName.trim()) e.firstName = 'First name is required';
    if (!formData.lastName.trim()) e.lastName = 'Last name is required';
    if (!formData.email) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) e.email = 'Enter a valid email';
    if (!formData.phone.trim()) e.phone = 'Phone number is required';
    return e;
  };

  const validateStep2 = () => {
    const e = {};
    if (!formData.examType) e.examType = 'Please select an exam type';
    if (!formData.password) e.password = 'Password is required';
    else if (formData.password.length < 8) e.password = 'Password must be at least 8 characters';
    if (!formData.confirmPassword) e.confirmPassword = 'Please confirm your password';
    else if (formData.password !== formData.confirmPassword) e.confirmPassword = 'Passwords do not match';
    if (!formData.agreeTerms) e.agreeTerms = 'You must agree to the terms';
    return e;
  };

  const handleChange = (e) => {
    const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormData({ ...formData, [e.target.name]: val });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleNextStep = (e) => {
    e.preventDefault();
    const errs = validateStep1();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setStep(2);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validateStep2();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    setTimeout(() => { setLoading(false); setSubmitted(true); }, 1600);
  };

  const passwordStrength = () => {
    const p = formData.password;
    if (!p) return 0;
    let s = 0;
    if (p.length >= 8) s++;
    if (/[A-Z]/.test(p)) s++;
    if (/[0-9]/.test(p)) s++;
    if (/[^A-Za-z0-9]/.test(p)) s++;
    return s;
  };
  const strength = passwordStrength();
  const strengthLabel = ['', 'Weak', 'Fair', 'Good', 'Strong'][strength];
  const strengthClass = ['', 'weak', 'fair', 'good', 'strong'][strength];

  return (
    <main className="auth-page signup-page">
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
              Start your path to <span>professional success</span>
            </h2>
            <p className="auth-brand__sub">
              Join over 10,000 students who have passed their ICAN, ATS and ACCA exams with Nigeria's most trusted online tutoring platform.
            </p>
            <ul className="auth-brand__bullets">
              <li><span className="auth-brand__bullet-icon"><svg width="14" height="14" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M16.7 5.3a1 1 0 0 0-1.4 0L8 12.6 4.7 9.3a1 1 0 0 0-1.4 1.4l4 4a1 1 0 0 0 1.4 0l8-8a1 1 0 0 0 0-1.4z" fill="#7fb413"/></svg></span>Free access to preview lectures</li>
              <li><span className="auth-brand__bullet-icon"><svg width="14" height="14" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M16.7 5.3a1 1 0 0 0-1.4 0L8 12.6 4.7 9.3a1 1 0 0 0-1.4 1.4l4 4a1 1 0 0 0 1.4 0l8-8a1 1 0 0 0 0-1.4z" fill="#7fb413"/></svg></span>Structured exam study plans</li>
              <li><span className="auth-brand__bullet-icon"><svg width="14" height="14" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M16.7 5.3a1 1 0 0 0-1.4 0L8 12.6 4.7 9.3a1 1 0 0 0-1.4 1.4l4 4a1 1 0 0 0 1.4 0l8-8a1 1 0 0 0 0-1.4z" fill="#7fb413"/></svg></span>Mock exams &amp; past questions</li>
              <li><span className="auth-brand__bullet-icon"><svg width="14" height="14" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M16.7 5.3a1 1 0 0 0-1.4 0L8 12.6 4.7 9.3a1 1 0 0 0-1.4 1.4l4 4a1 1 0 0 0 1.4 0l8-8a1 1 0 0 0 0-1.4z" fill="#7fb413"/></svg></span>Community support &amp; mentorship</li>
            </ul>
            {/* Step indicator on brand panel */}
            <div className="signup-steps-visual">
              <div className={`signup-step-dot ${step >= 1 ? 'active' : ''}`}>
                <span>1</span>
                <p>Personal Info</p>
              </div>
              <div className="signup-step-line" />
              <div className={`signup-step-dot ${step >= 2 ? 'active' : ''}`}>
                <span>2</span>
                <p>Account Setup</p>
              </div>
            </div>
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
                  <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
                    <circle cx="32" cy="32" r="32" fill="#eaf4d4"/>
                    <circle cx="32" cy="32" r="24" fill="#7fb413"/>
                    <path d="M20 32l8 8 16-16" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h3>Account Created!</h3>
                <p>Welcome to ICAN Online Tutors. Check your email to verify your account.</p>
                <Link to="/login" className="auth-submit-btn auth-submit-btn--success-link">
                  Sign In Now <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                </Link>
              </div>
            ) : (
              <>
                <div className="auth-form-header">
                  <div className="signup-step-badge">Step {step} of 2</div>
                  <h1>{step === 1 ? 'Create your account' : 'Set up your profile'}</h1>
                  <p>
                    Already have an account?{' '}
                    <Link to="/login" className="auth-link">Sign in</Link>
                  </p>
                </div>

                {step === 1 && (
                  <>
                    <a href="https://icanonlinetutors.com/app/signup" className="auth-social-btn" aria-label="Sign up with Google">
                      <svg width="18" height="18" viewBox="0 0 48 48">
                        <path fill="#FFC107" d="M43.6 20H24v8h11.3c-1.6 4.6-6 8-11.3 8-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.7 1.1 7.8 2.9l5.7-5.7C33.7 6 29.1 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.7-.4-4z"/>
                        <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.4 15.1 18.9 12 24 12c3 0 5.7 1.1 7.8 2.9l5.7-5.7C33.7 6 29.1 4 24 4 16.3 4 9.7 8.4 6.3 14.7z"/>
                        <path fill="#4CAF50" d="M24 44c5 0 9.6-1.9 13-5l-6-5.2c-2 1.4-4.5 2.2-7 2.2-5.2 0-9.6-3.4-11.2-8l-6.5 5C7.8 39.5 15.3 44 24 44z"/>
                        <path fill="#1976D2" d="M43.6 20H24v8h11.3c-.7 2-2 3.8-3.7 5l6 5.2c3.5-3.3 5.4-8 5.4-13.2 0-1.3-.1-2.7-.4-4z"/>
                      </svg>
                      Sign up with Google
                    </a>
                    <div className="auth-divider"><span>or sign up with email</span></div>
                  </>
                )}

                <form
                  className="auth-form"
                  onSubmit={step === 1 ? handleNextStep : handleSubmit}
                  noValidate
                >
                  {step === 1 ? (
                    <>
                      {/* Step 1: Personal Info */}
                      <div className="auth-form__row">
                        <div className={`auth-field ${errors.firstName ? 'auth-field--error' : ''}`}>
                          <label htmlFor="firstName">First Name</label>
                          <div className="auth-field__input-wrap">
                            <svg className="auth-field__icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                            <input id="firstName" name="firstName" type="text" autoComplete="given-name" placeholder="First name" value={formData.firstName} onChange={handleChange} aria-invalid={!!errors.firstName} />
                          </div>
                          {errors.firstName && <span className="auth-field__error" role="alert">{errors.firstName}</span>}
                        </div>
                        <div className={`auth-field ${errors.lastName ? 'auth-field--error' : ''}`}>
                          <label htmlFor="lastName">Last Name</label>
                          <div className="auth-field__input-wrap">
                            <svg className="auth-field__icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                            <input id="lastName" name="lastName" type="text" autoComplete="family-name" placeholder="Last name" value={formData.lastName} onChange={handleChange} aria-invalid={!!errors.lastName} />
                          </div>
                          {errors.lastName && <span className="auth-field__error" role="alert">{errors.lastName}</span>}
                        </div>
                      </div>

                      <div className={`auth-field ${errors.email ? 'auth-field--error' : ''}`}>
                        <label htmlFor="signup-email">Email Address</label>
                        <div className="auth-field__input-wrap">
                          <svg className="auth-field__icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                          <input id="signup-email" name="email" type="email" autoComplete="email" placeholder="your@email.com" value={formData.email} onChange={handleChange} aria-invalid={!!errors.email} />
                        </div>
                        {errors.email && <span className="auth-field__error" role="alert">{errors.email}</span>}
                      </div>

                      <div className={`auth-field ${errors.phone ? 'auth-field--error' : ''}`}>
                        <label htmlFor="phone">Phone Number</label>
                        <div className="auth-field__input-wrap">
                          <svg className="auth-field__icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                          <input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="+234 000 000 0000" value={formData.phone} onChange={handleChange} aria-invalid={!!errors.phone} />
                        </div>
                        {errors.phone && <span className="auth-field__error" role="alert">{errors.phone}</span>}
                      </div>

                      <button type="submit" className="auth-submit-btn">
                        Continue <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                      </button>
                    </>
                  ) : (
                    <>
                      {/* Step 2: Account Setup */}
                      <div className={`auth-field ${errors.examType ? 'auth-field--error' : ''}`}>
                        <label htmlFor="examType">Exam You're Preparing For</label>
                        <div className="auth-field__input-wrap">
                          <svg className="auth-field__icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
                          <select id="examType" name="examType" value={formData.examType} onChange={handleChange} className="auth-select" aria-invalid={!!errors.examType}>
                            <option value="">Select exam type…</option>
                            {examOptions.map(o => (
                              <option key={o.value} value={o.value}>{o.label}</option>
                            ))}
                          </select>
                        </div>
                        {errors.examType && <span className="auth-field__error" role="alert">{errors.examType}</span>}
                      </div>

                      <div className={`auth-field ${errors.password ? 'auth-field--error' : ''}`}>
                        <label htmlFor="signup-password">Create Password</label>
                        <div className="auth-field__input-wrap">
                          <svg className="auth-field__icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                          <input id="signup-password" name="password" type={showPassword ? 'text' : 'password'} autoComplete="new-password" placeholder="Min 8 characters" value={formData.password} onChange={handleChange} aria-invalid={!!errors.password} />
                          <button type="button" className="auth-field__toggle" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? 'Hide password' : 'Show password'}>
                            {showPassword ? (
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                            ) : (
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                            )}
                          </button>
                        </div>
                        {formData.password && (
                          <div className="password-strength">
                            <div className="password-strength__bars">
                              {[1, 2, 3, 4].map(i => (
                                <div key={i} className={`password-strength__bar ${strength >= i ? strengthClass : ''}`} />
                              ))}
                            </div>
                            <span className={`password-strength__label password-strength__label--${strengthClass}`}>{strengthLabel}</span>
                          </div>
                        )}
                        {errors.password && <span className="auth-field__error" role="alert">{errors.password}</span>}
                      </div>

                      <div className={`auth-field ${errors.confirmPassword ? 'auth-field--error' : ''}`}>
                        <label htmlFor="confirmPassword">Confirm Password</label>
                        <div className="auth-field__input-wrap">
                          <svg className="auth-field__icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                          <input id="confirmPassword" name="confirmPassword" type={showConfirm ? 'text' : 'password'} autoComplete="new-password" placeholder="Re-enter your password" value={formData.confirmPassword} onChange={handleChange} aria-invalid={!!errors.confirmPassword} />
                          <button type="button" className="auth-field__toggle" onClick={() => setShowConfirm(!showConfirm)} aria-label={showConfirm ? 'Hide password' : 'Show password'}>
                            {showConfirm ? (
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                            ) : (
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                            )}
                          </button>
                        </div>
                        {errors.confirmPassword && <span className="auth-field__error" role="alert">{errors.confirmPassword}</span>}
                      </div>

                      <div className={`auth-field auth-field--checkbox ${errors.agreeTerms ? 'auth-field--error' : ''}`}>
                        <label className="auth-checkbox-label">
                          <input type="checkbox" name="agreeTerms" checked={formData.agreeTerms} onChange={handleChange} />
                          <span className="auth-checkbox-custom" />
                          <span>
                            I agree to the{' '}
                            <a href="https://icanonlinetutors.com" target="_blank" rel="noreferrer" className="auth-link">Terms of Service</a>{' '}
                            and{' '}
                            <a href="https://icanonlinetutors.com" target="_blank" rel="noreferrer" className="auth-link">Privacy Policy</a>
                          </span>
                        </label>
                        {errors.agreeTerms && <span className="auth-field__error" role="alert">{errors.agreeTerms}</span>}
                      </div>

                      <div className="auth-form__actions">
                        <button type="button" className="auth-back-btn" onClick={() => { setStep(1); setErrors({}); }}>
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
                          Back
                        </button>
                        <button type="submit" className={`auth-submit-btn auth-submit-btn--flex ${loading ? 'auth-submit-btn--loading' : ''}`} disabled={loading}>
                          {loading ? <span className="auth-spinner" aria-hidden="true" /> : <>Create Account <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></>}
                        </button>
                      </div>
                    </>
                  )}
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
