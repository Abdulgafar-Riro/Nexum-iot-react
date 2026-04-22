import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './ResourcesPage.css';

const RESOURCE_CATEGORIES = [
  { id: 'all', label: 'All Resources' },
  { id: 'pathfinder', label: 'Pathfinders' },
  { id: 'studytext', label: 'Study Texts' },
  { id: 'pastquestions', label: 'Past Questions' },
  { id: 'studytips', label: 'Study Tips' },
  { id: 'syllabus', label: 'Syllabus' },
];

const RESOURCES = [
  {
    id: 1,
    title: 'ICAN Foundation Level — Pathfinder Pack',
    category: 'pathfinder',
    level: 'Foundation',
    fileType: 'PDF',
    size: '4.2 MB',
    diet: 'Nov 2024',
    description: 'Comprehensive pathfinder covering all Foundation Level subjects including Financial Accounting, Business Law, and Quantitative Techniques.',
    href: 'https://icanonlinetutors.com/ican-resources/',
    icon: '📘',
  },
  {
    id: 2,
    title: 'ICAN Skills Level — Pathfinder Pack',
    category: 'pathfinder',
    level: 'Skills',
    fileType: 'PDF',
    size: '5.8 MB',
    diet: 'Nov 2024',
    description: 'Skills Level pathfinder for Management Accounting, Audit & Assurance, Taxation, Financial Reporting, and more.',
    href: 'https://icanonlinetutors.com/ican-resources/',
    icon: '📗',
  },
  {
    id: 3,
    title: 'ICAN Professional Level — Pathfinder Pack',
    category: 'pathfinder',
    level: 'Professional',
    fileType: 'PDF',
    size: '6.1 MB',
    diet: 'Nov 2024',
    description: 'Professional Level pathfinder for Corporate Reporting, Advanced Audit & Assurance, and Strategy, Governance & Risk.',
    href: 'https://icanonlinetutors.com/ican-resources/',
    icon: '📕',
  },
  {
    id: 4,
    title: 'ICAN Study Text — Financial Accounting (F3)',
    category: 'studytext',
    level: 'Foundation',
    fileType: 'PDF',
    size: '8.3 MB',
    diet: '2024',
    description: 'Complete study text for the Financial Accounting paper at Foundation Level, with worked examples and practice questions.',
    href: 'https://icanonlinetutors.com/ican-resources/',
    icon: '📔',
  },
  {
    id: 5,
    title: 'ICAN Study Text — Taxation (S3)',
    category: 'studytext',
    level: 'Skills',
    fileType: 'PDF',
    size: '7.9 MB',
    diet: '2024',
    description: 'Comprehensive study text covering Nigerian tax laws, personal income tax, company income tax, and VAT.',
    href: 'https://icanonlinetutors.com/ican-resources/',
    icon: '📔',
  },
  {
    id: 6,
    title: 'ICAN Past Questions — Foundation Level (2018–2024)',
    category: 'pastquestions',
    level: 'Foundation',
    fileType: 'PDF',
    size: '12.4 MB',
    diet: '2018–2024',
    description: 'Six years of past exam questions with model answers for all Foundation Level subjects.',
    href: 'https://icanonlinetutors.com/ican-resources/',
    icon: '📝',
  },
  {
    id: 7,
    title: 'ICAN Past Questions — Skills Level (2018–2024)',
    category: 'pastquestions',
    level: 'Skills',
    fileType: 'PDF',
    size: '14.7 MB',
    diet: '2018–2024',
    description: 'Six years of Skills Level past exam questions with full model answers and examiner reports.',
    href: 'https://icanonlinetutors.com/ican-resources/',
    icon: '📝',
  },
  {
    id: 8,
    title: 'ICAN Examination Syllabus 2024/2025',
    category: 'syllabus',
    level: 'All Levels',
    fileType: 'PDF',
    size: '1.2 MB',
    diet: '2024/2025',
    description: 'Official ICAN examination syllabus for all levels and subjects for the 2024/2025 examination year.',
    href: 'https://icanonlinetutors.com/ican-resources/',
    icon: '📋',
  },
  {
    id: 9,
    title: 'Top 10 Study Tips for ICAN Candidates',
    category: 'studytips',
    level: 'All Levels',
    fileType: 'Article',
    size: '—',
    diet: '2024',
    description: 'Practical, IOT-tested study tips to help you pass your ICAN exams on the first attempt, from time management to exam technique.',
    href: 'https://icanonlinetutors.com/ican-resources/',
    icon: '💡',
  },
  {
    id: 10,
    title: 'How to Interpret ICAN Examiner Reports',
    category: 'studytips',
    level: 'All Levels',
    fileType: 'Article',
    size: '—',
    diet: '2024',
    description: 'A guide to extracting maximum value from official ICAN examiner feedback to sharpen your exam preparation.',
    href: 'https://icanonlinetutors.com/ican-resources/',
    icon: '💡',
  },
];

const LEVEL_BADGES = {
  'Foundation': 'foundation',
  'Skills': 'skills',
  'Professional': 'professional',
  'All Levels': 'all',
};

export default function ICANResourcesPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = RESOURCES.filter((r) => {
    const matchCat = activeCategory === 'all' || r.category === activeCategory;
    const matchSearch = !searchQuery ||
      r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <main className="resources-page ican-resources-page">
      {/* Hero */}
      <section className="resources-hero resources-hero--ican">
        <div className="container">
          <div className="resources-hero__logo">
            <img src="/images/ICAN-LOGO-2-300x158.png" alt="ICAN" />
          </div>
          <p className="section-label">Free Study Materials</p>
          <h1>ICAN <span>Resources</span></h1>
          <p className="resources-hero__sub">
            Download free ICAN pathfinders, study texts, past questions, and exam guides — curated by IOT tutors to help you pass first time.
          </p>
          <div className="resources-hero__chips">
            <span className="resources-chip">📘 Pathfinders</span>
            <span className="resources-chip">📝 Past Questions</span>
            <span className="resources-chip">📋 Syllabuses</span>
            <span className="resources-chip">💡 Study Tips</span>
          </div>
        </div>
      </section>

      {/* Search + Filter */}
      <div className="resources-filter-bar">
        <div className="container">
          <div className="resources-filter-bar__inner">
            <div className="resources-search">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              <input
                type="search"
                placeholder="Search resources…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search ICAN resources"
              />
            </div>
            <div className="resources-filter-tabs">
              {RESOURCE_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  className={`resources-filter-tab ${activeCategory === cat.id ? 'resources-filter-tab--active' : ''}`}
                  onClick={() => setActiveCategory(cat.id)}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Resources grid */}
      <section className="resources-main section">
        <div className="container">
          <div className="resources-grid-header">
            <p className="resources-count">
              Showing <strong>{filtered.length}</strong> resource{filtered.length !== 1 ? 's' : ''}
            </p>
          </div>

          {filtered.length === 0 ? (
            <div className="resources-empty">
              <p>No resources found for "<strong>{searchQuery}</strong>".</p>
              <button className="resources-reset-btn" onClick={() => { setSearchQuery(''); setActiveCategory('all'); }}>Clear filters</button>
            </div>
          ) : (
            <div className="resources-grid">
              {filtered.map((res) => (
                <article key={res.id} className="resource-card">
                  <div className="resource-card__icon-wrap">{res.icon}</div>
                  <div className="resource-card__body">
                    <div className="resource-card__meta">
                      <span className={`resource-level-badge resource-level-badge--${LEVEL_BADGES[res.level] || 'all'}`}>{res.level}</span>
                      {res.fileType !== 'Article' && (
                        <span className="resource-filetype">{res.fileType} · {res.size}</span>
                      )}
                      {res.fileType === 'Article' && (
                        <span className="resource-filetype resource-filetype--article">Article</span>
                      )}
                    </div>
                    <h3 className="resource-card__title">{res.title}</h3>
                    <p className="resource-card__desc">{res.description}</p>
                    <p className="resource-card__diet">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                      Diet / Year: {res.diet}
                    </p>
                  </div>
                  <a
                    href={res.href}
                    className="resource-card__download"
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Download ${res.title}`}
                  >
                    {res.fileType === 'Article' ? (
                      <>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                        Read
                      </>
                    ) : (
                      <>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                        Download
                      </>
                    )}
                  </a>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="resources-cta">
        <div className="container">
          <div className="resources-cta__inner">
            <div>
              <h2>Ready to ace your ICAN exams?</h2>
              <p>Join thousands of successful candidates with IOT's structured video courses and live tutoring.</p>
            </div>
            <div className="resources-cta__actions">
              <Link to="/courses" className="resources-cta-btn resources-cta-btn--primary">Browse ICAN Courses</Link>
              <Link to="/contact" className="resources-cta-btn resources-cta-btn--outline">Talk to a Tutor</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
