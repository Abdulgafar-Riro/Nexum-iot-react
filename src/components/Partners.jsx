import React from 'react';
import './Partners.css';

export default function Partners() {
  return (
    <section className="partners section" aria-labelledby="partners-title">
      <div className="container">
        <h2 className="section-title partners__heading" id="partners-title">
          Our Recognition / <span>Partners</span>
        </h2>
        <ul className="partners__grid" aria-label="Partner organisations">
          <li className="partners__item">
            <img src="/images/ICAN-LOGO-2-300x158.png" alt="ICAN – Institute of Chartered Accountants of Nigeria" width="300" height="158" loading="lazy" />
          </li>
          <li className="partners__item">
            <img src="/images/accalogo-freelogovectors.net_-1-300x158.png" alt="ACCA – Association of Chartered Certified Accountants" width="300" height="158" loading="lazy" />
          </li>
          <li className="partners__item">
            <img src="/images/images-1.png" alt="The Guardian Nigeria" width="300" height="158" loading="lazy" />
          </li>
        </ul>
      </div>
    </section>
  );
}
