import React, { useState, useEffect, useCallback } from 'react';
import { testimonials } from '../data/siteData';
import './Testimonials.css';

function Stars({ count }) {
  return (
    <div className="stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} className={i < count ? 'star star--filled' : 'star'} viewBox="0 0 20 20" width="16" height="16">
          <path d="M10 1l2.39 4.85L18 6.74l-4 3.9.94 5.5L10 13.77 5.06 16.14 6 10.64 2 6.74l5.61-.89z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [animating, setAnimating] = useState(false);

  const goTo = useCallback((idx) => {
    if (animating) return;
    setAnimating(true);
    setActive(idx);
    setTimeout(() => setAnimating(false), 400);
  }, [animating]);

  const prev = () => goTo((active - 1 + testimonials.length) % testimonials.length);
  const next = useCallback(() => goTo((active + 1) % testimonials.length), [active, goTo]);

  useEffect(() => {
    const t = setInterval(next, 5000);
    return () => clearInterval(t);
  }, [next]);

  const visible = [
    testimonials[active],
    testimonials[(active + 1) % testimonials.length],
    testimonials[(active + 2) % testimonials.length],
  ];

  return (
    <section className="testimonials section">
      <div className="container">
        <div className="testimonials__header">
          <div>
            <div className="section-label">Testimonials</div>
            <h2 className="section-title">What Our <span>Students/Alumni</span> Say</h2>
          </div>
          <div className="testimonials__nav">
            <button className="testimonials__nav-btn" onClick={prev} aria-label="Previous">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M15 18l-6-6 6-6"/>
              </svg>
            </button>
            <button className="testimonials__nav-btn" onClick={next} aria-label="Next">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 18l6-6-6-6"/>
              </svg>
            </button>
          </div>
        </div>

        <div className="testimonials__grid">
          {visible.map((t, i) => (
            <div key={`${t.name}-${active}-${i}`} className={`testimonials__card ${i === 0 ? 'testimonials__card--featured' : ''}`}>
              <div className="testimonials__card-top">
                <img src={t.img} alt={t.name} className="testimonials__avatar" loading="lazy" />
                <div>
                  <h4 className="testimonials__name">{t.name}</h4>
                  <p className="testimonials__role">{t.role}</p>
                  <Stars count={t.stars} />
                </div>
              </div>
              <p className="testimonials__text">"{t.text}"</p>
            </div>
          ))}
        </div>

        <div className="testimonials__dots">
          {testimonials.map((_, i) => (
            <button
              key={i}
              className={`testimonials__dot ${i === active ? 'testimonials__dot--active' : ''}`}
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
