import React from 'react';
import { news } from '../data/siteData';
import './NewsSection.css';

export default function NewsSection() {
  return (
    <section className="news section">
      <div className="container">
        <h2 className="section-title" style={{ marginBottom: 40 }}>
          Featured in the <span>News</span>
        </h2>
        <div className="news__grid">
          {news.map((item) => (
            <a
              key={item.title}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="news__card"
              style={{ backgroundImage: `url(${item.bg})` }}
            >
              <div className="news__overlay" />
              <div className="news__content">
                <h4 className="news__title">{item.title}</h4>
                <span className="news__read">Read more →</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
