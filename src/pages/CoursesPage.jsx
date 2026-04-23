import React, { useState } from 'react';
import './CoursesPage.css';

const courseCategories = [
  {
    slug: 'all',
    label: 'All Courses',
  },
  { slug: 'ican', label: 'ICAN' },
  { slug: 'ats', label: 'ATS' },
  { slug: 'acca', label: 'ACCA' },
  { slug: 'free', label: 'Free' },
];

const courses = [
  {
    title: 'ICAN Premium',
    count: '15 Courses',
    category: 'ican',
    bg: '/images/image-2-min.webp',
    href: 'https://icanonlinetutors.com/app/courses?category=ican-premium',
    badge: 'Best Seller',
    desc: 'Full live classes + downloadable videos + study packs.',
  },
  {
    title: 'ICAN Standard',
    count: '15 Courses',
    category: 'ican',
    bg: '/images/image-3-min.webp',
    href: 'https://icanonlinetutors.com/app/courses?category=ican-standard',
    desc: 'Downloadable video lectures + study materials.',
  },
  {
    title: 'ICAN Basic',
    count: '15 Courses',
    category: 'ican',
    bg: '/images/image-4-min.webp',
    href: 'https://icanonlinetutors.com/app/courses?category=ican-basic',
    desc: 'Non-downloadable videos + core study materials.',
  },
  {
    title: 'ATS Standard',
    count: '12 Courses',
    category: 'ats',
    bg: '/images/image-7-min.webp',
    href: 'https://icanonlinetutors.com/app/courses?category=ats-standard-plan',
    badge: 'Popular',
    desc: 'Downloadable videos + live online classes + study pack.',
  },
  {
    title: 'ATS Basic',
    count: '12 Courses',
    category: 'ats',
    bg: '/images/Rectangle-542-min.webp',
    href: 'https://icanonlinetutors.com/app/courses?category=ats-basic-plan',
    desc: 'Video lectures + lesson notes + study materials.',
  },
  {
    title: 'ACCA',
    count: '12 Courses',
    category: 'acca',
    bg: '/images/Rectangle-512-min.webp',
    href: 'https://icanonlinetutors.com/app/courses?category=acca-premium-plan',
    desc: 'ACCA exam preparation with experienced tutors.',
  },
  {
    title: 'CITN',
    count: '1 Course',
    category: 'ican',
    bg: '/images/image-5-min.webp',
    href: 'https://icanonlinetutors.com/app/courses?category=citn',
    desc: 'Chartered Institute of Taxation of Nigeria exam prep.',
  },
  {
    title: 'Free Courses',
    count: '7 Courses',
    category: 'free',
    bg: '/images/image-6-min.webp',
    href: 'https://icanonlinetutors.com/app/courses?category=free',
    badge: 'Free',
    desc: 'Start learning today with our free trial courses.',
  },
];

export default function CoursesPage() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filtered = activeFilter === 'all'
    ? courses
    : courses.filter((c) => c.category === activeFilter);

  return (
    <main className="courses-page">
      {/* Hero */}
      <section className="courses-hero">
        <div className="container">
          <p className="section-label">Our Courses Quick View</p>
          <h1>Browse All <span>Courses</span></h1>
          <p className="courses-hero__sub">
            Choose from our wide range of professional accounting and finance courses,
            taught by certified tutors with years of experience.
          </p>
        </div>
      </section>

      {/* Filter + Grid */}
      <section className="courses-main section">
        <div className="container">
          {/* Filter Tabs */}
          <div className="courses-filters">
            {courseCategories.map((cat) => (
              <button
                key={cat.slug}
                className={`courses-filter__btn ${activeFilter === cat.slug ? 'courses-filter__btn--active' : ''}`}
                onClick={() => setActiveFilter(cat.slug)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="courses-grid">
            {filtered.map((course) => (
              <a
                key={course.title}
                href={course.href}
                target="_blank"
                rel="noreferrer"
                className="courses-card"
                style={{ backgroundImage: `url(${course.bg})` }}
              >
                <div className="courses-card__overlay" />
                {course.badge && (
                  <div className="courses-card__badge">{course.badge}</div>
                )}
                <div className="courses-card__content">
                  <h3 className="courses-card__title">{course.title}</h3>
                  <p className="courses-card__count">{course.count}</p>
                  <p className="courses-card__desc">{course.desc}</p>
                  <span className="courses-card__cta">
                    View Courses <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                  </span>
                </div>
              </a>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="courses-empty">
              <p>No courses found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="courses-cta">
        <div className="container courses-cta__inner">
          <div>
            <h2>Not sure which course to pick?</h2>
            <p>Chat with our team and we'll help you choose the right plan for your goals.</p>
          </div>
          <div className="courses-cta__btns">
            <a
              href="https://icanonlinetutors.com/app/signup"
              className="btn btn-primary"
              target="_blank"
              rel="noreferrer"
            >
              Sign Up Free
            </a>
            <a href="/contact" className="btn btn-outline">
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
