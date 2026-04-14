import React from 'react';
import './Partners.css';

export default function Partners() {
  return (
    <section className="partners section">
      <div className="container">
        <h2 className="section-title" style={{ textAlign: 'center', marginBottom: 48 }}>
          Our Recognition / <span>Partners</span>
        </h2>
        <div className="partners__grid">
          <div className="partners__item">
            <img src="/images/ICAN-LOGO-2-300x158.png" alt="ICAN" loading="lazy" />
          </div>
          <div className="partners__item">
            <img src="/images/accalogo-freelogovectors.net_-1-300x158.png" alt="ACCA" loading="lazy" />
          </div>
          <div className="partners__item">
            <img src="/images/images-1.png" alt="The Guardian" loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  );
}
