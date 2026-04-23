import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './BlogNewsPage.css';

const ALL_POSTS = [
  {
    id: 1,
    title: 'How To Become a Successful Chartered Accountant in Nigeria',
    category: 'ICAN',
    tags: ['ICAN'],
    date: 'March 12, 2023',
    author: 'ICAN Online Tutors',
    readTime: '5 min read',
    image: '/images/HOW-TO-BECOME-A-SUCCESSFUL-CHARTERED-ACCOUNTANT-IN-NIGERIA-768x432.png',
    excerpt:
      'Many people are interested in knowing what it takes to become a successful chartered accountant in Nigeria. Having the quest for accurate information is the perfect initial step into a rewarding career in accounting and finance.',
    href: 'https://icanonlinetutors.com/how-to-become-a-successful-chartered-accountant-in-nigeria/',
    featured: true,
  },
  {
    id: 2,
    title: 'Tips for Learning from Home',
    category: 'IOT Blog',
    tags: ['IOT Blog'],
    date: 'May 4, 2022',
    author: 'ICAN Online Tutors',
    readTime: '4 min read',
    image: '/images/tips-for-effective-remote-learning-768x432.png',
    excerpt:
      'Due to the big blow on the world caused by the Covid-19 pandemic, learning from home became absolutely necessary. The world witnessed a significant shift from its normal way of doing things.',
    href: 'https://icanonlinetutors.com/tips-for-learning-from-home/',
    featured: false,
  },
  {
    id: 3,
    title: 'How to Use Zoom for Online Classes',
    category: 'IOT Blog',
    tags: ['IOT Blog'],
    date: 'April 20, 2022',
    author: 'ICAN Online Tutors',
    readTime: '3 min read',
    image: '/images/use-zoom-768x432.png',
    excerpt:
      'With the increased demand for remote learning and meetings, Zoom has gained remarkable popularity in the virtual world. Learning how to use Zoom effectively is necessary for both teachers and students.',
    href: 'https://icanonlinetutors.com/how-to-use-zoom/',
    featured: false,
  },
  {
    id: 4,
    title: 'Why You Should Consider Early Preparation for ICAN',
    category: 'ICAN',
    tags: ['ICAN'],
    date: 'February 8, 2022',
    author: 'ICAN Online Tutors',
    readTime: '6 min read',
    image: '/images/early-preparation-for-ICAN-768x432.png',
    excerpt:
      'There is a popular saying that "To be fully prepared is half the victory". This quote is very relevant in your preparations for the professional ICAN examination. There are many reasons why early preparation is vital.',
    href: 'https://icanonlinetutors.com/why-you-should-consider-early-preparation-for-ican/',
    featured: false,
  },
  {
    id: 5,
    title: "4 Reasons Why You Need to Join IOT's Premium Class",
    category: 'ICAN',
    tags: ['ACCA', 'ATS', 'CITN', 'ICAN'],
    date: 'January 15, 2022',
    author: 'ICAN Online Tutors',
    readTime: '4 min read',
    image: '/images/early-preparation-for-ICAN-1-768x432.png',
    excerpt:
      "From the moment you join our premium class on WhatsApp, you will get access to dedicated tutors who are fully prepared to guide you through the path of success. One-on-one interactions are at the heart of what we do.",
    href: 'https://icanonlinetutors.com/4-reasons-why-you-need-to-join-iots-premium-class/',
    featured: false,
  },
  {
    id: 6,
    title: 'How To Deal With Examination Failure',
    category: 'ICAN',
    tags: ['ACCA', 'ATS', 'CITN', 'ICAN'],
    date: 'December 3, 2021',
    author: 'ICAN Online Tutors',
    readTime: '7 min read',
    image: '/images/how-to-deal-with-examination-failure-768x432.png',
    excerpt:
      'According to John Maxwell, the difference between average people and achieving people is their perception of and response to failure. This means that all people fail, but how you respond determines your future success.',
    href: 'https://icanonlinetutors.com/how-to-deal-with-examination-failure/',
    featured: false,
  },
];

const ALL_CATEGORIES = ['All', 'ICAN', 'ATS', 'ACCA', 'CITN', 'IOT Blog'];

export default function BlogNewsPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = ALL_POSTS.filter((p) => {
    const matchCat = activeCategory === 'All' || p.tags.includes(activeCategory);
    const matchSearch =
      !searchQuery ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  const featured = filtered.find((p) => p.featured) || filtered[0];
  const rest = filtered.filter((p) => p.id !== featured?.id);

  return (
    <main className="blog-page">
      {/* Hero */}
      <section className="blog-hero">
        <div className="container">
          <p className="section-label">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
            Blog &amp; News
          </p>
          <h1>Latest <span>Articles</span> &amp; Updates</h1>
          <p className="blog-hero__sub">
            Study tips, exam strategies, and career advice from Nigeria's leading accounting exam tutors.
          </p>

          {/* Search bar */}
          <div className="blog-search">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input
              type="search"
              placeholder="Search articles…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search blog posts"
            />
            {searchQuery && (
              <button className="blog-search__clear" onClick={() => setSearchQuery('')} aria-label="Clear search"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>
            )}
          </div>
        </div>
      </section>

      {/* Category filter */}
      <div className="blog-filter-bar">
        <div className="container">
          <div className="blog-filter-bar__inner">
            {ALL_CATEGORIES.map((cat) => (
              <button
                key={cat}
                className={`blog-filter-btn ${activeCategory === cat ? 'blog-filter-btn--active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Posts Grid */}
      <section className="blog-main section">
        <div className="container">
          {filtered.length === 0 ? (
            <div className="blog-empty">
              <p>No articles found for "<strong>{searchQuery}</strong>" in <strong>{activeCategory}</strong>.</p>
              <button className="blog-reset-btn" onClick={() => { setSearchQuery(''); setActiveCategory('All'); }}>Clear filters</button>
            </div>
          ) : (
            <>
              {/* Featured post */}
              {featured && (
                <article className="blog-featured" aria-label="Featured article">
                  <div className="blog-featured__img-wrap">
                    <img src={featured.image} alt={featured.title} loading="lazy" />
                    <span className="blog-featured__label">Featured</span>
                  </div>
                  <div className="blog-featured__body">
                    <div className="blog-post__meta">
                      <span className="blog-post__category">{featured.category}</span>
                      <span className="blog-post__dot" aria-hidden="true">·</span>
                      <span>{featured.date}</span>
                      <span className="blog-post__dot" aria-hidden="true">·</span>
                      <span>{featured.readTime}</span>
                    </div>
                    <h2 className="blog-featured__title">{featured.title}</h2>
                    <p className="blog-featured__excerpt">{featured.excerpt}</p>
                    <div className="blog-featured__footer">
                      <div className="blog-post__author">
                        <div className="blog-post__avatar" aria-hidden="true">IOT</div>
                        <span>{featured.author}</span>
                      </div>
                      <a href={featured.href} className="blog-read-more" target="_blank" rel="noreferrer">
                        Read Article
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                      </a>
                    </div>
                  </div>
                </article>
              )}

              {/* Post grid */}
              {rest.length > 0 && (
                <div className="blog-grid">
                  {rest.map((post) => (
                    <article key={post.id} className="blog-card">
                      <a href={post.href} target="_blank" rel="noreferrer" className="blog-card__img-wrap" tabIndex="-1" aria-hidden="true">
                        <img src={post.image} alt={post.title} loading="lazy" />
                        <div className="blog-card__overlay">
                          <span>Read More</span>
                        </div>
                      </a>
                      <div className="blog-card__body">
                        <div className="blog-post__meta">
                          <span className="blog-post__category">{post.category}</span>
                          <span className="blog-post__dot" aria-hidden="true">·</span>
                          <span>{post.readTime}</span>
                        </div>
                        <h3 className="blog-card__title">
                          <a href={post.href} target="_blank" rel="noreferrer">{post.title}</a>
                        </h3>
                        <p className="blog-card__excerpt">{post.excerpt}</p>
                        <div className="blog-card__footer">
                          <div className="blog-post__author">
                            <div className="blog-post__avatar" aria-hidden="true">IOT</div>
                            <span>{post.date}</span>
                          </div>
                          <a href={post.href} target="_blank" rel="noreferrer" className="blog-read-more blog-read-more--sm">
                            Read More <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                          </a>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="blog-newsletter">
        <div className="container">
          <div className="blog-newsletter__inner">
            <div className="blog-newsletter__icon" aria-hidden="true">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
            </div>
            <div>
              <h3>Stay Updated</h3>
              <p>Get exam tips, study guides and IOT news delivered straight to your inbox.</p>
            </div>
            <a href="https://icanonlinetutors.com" className="blog-newsletter__btn" target="_blank" rel="noreferrer">
              Subscribe Now
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
