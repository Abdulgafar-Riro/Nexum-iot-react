import React from 'react';
import { categories } from '../data/siteData';
import './Categories.css';

export default function Categories() {
  return (
    <section className="categories section">
      <div className="container">
        <div className="section-label">Our Courses Quick View</div>
        <h2 className="section-title" style={{ marginBottom: 40 }}>
          Categories You Want to <span>Learn</span>
        </h2>
        <div className="categories__grid">
          {categories.map((cat) => (
            <a
              key={cat.title}
              href={cat.href}
              target="_blank"
              rel="noreferrer"
              className="categories__card"
              style={{ backgroundImage: `url(${cat.bg})` }}
            >
              <div className="categories__overlay" />
              <div className="categories__content">
                <h4 className="categories__title">{cat.title}</h4>
                <p className="categories__count">{cat.count}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
