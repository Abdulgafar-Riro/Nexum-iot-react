import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './ResourcesPage.css';

const RESOURCE_CATEGORIES = [
  { id: 'all', label: 'All Resources' },
  { id: 'studytext', label: 'Study Texts' },
  { id: 'pastquestions', label: 'Past Questions' },
  { id: 'studytips', label: 'Study Tips' },
  { id: 'syllabus', label: 'Syllabus' },
  { id: 'workbook', label: 'Workbooks' },
];

const RESOURCES = [
  { id: 1, title: 'ATS Stage 1 — Complete Study Pack', category: 'studytext', level: 'Stage 1', fileType: 'PDF', size: '5.4 MB', diet: '2024', description: 'Complete study text for all Stage 1 subjects: Business Communication, Introduction to Accounting, Business Mathematics, and Entrepreneurship.', href: 'https://icanonlinetutors.com/ats-resources/' },
  { id: 2, title: 'ATS Stage 2 — Complete Study Pack', category: 'studytext', level: 'Stage 2', fileType: 'PDF', size: '6.8 MB', diet: '2024', description: 'Complete study text for Stage 2: Financial Accounting, Cost Accounting, Principles of Auditing, and Taxation.', href: 'https://icanonlinetutors.com/ats-resources/' },
  { id: 3, title: 'ATS Stage 3 — Complete Study Pack', category: 'studytext', level: 'Stage 3', fileType: 'PDF', size: '7.2 MB', diet: '2024', description: 'Complete Stage 3 study material covering Management Accounting, Financial Reporting, Public Finance & Taxation, and IT Application.', href: 'https://icanonlinetutors.com/ats-resources/' },
  { id: 4, title: 'ATS Past Questions — Stage 1 (2018–2024)', category: 'pastquestions', level: 'Stage 1', fileType: 'PDF', size: '9.1 MB', diet: '2018–2024', description: 'Six years of Stage 1 past questions with model answers — essential for exam practice and revision.', href: 'https://icanonlinetutors.com/ats-resources/' },
  { id: 5, title: 'ATS Past Questions — Stage 2 (2018–2024)', category: 'pastquestions', level: 'Stage 2', fileType: 'PDF', size: '10.3 MB', diet: '2018–2024', description: 'Six years of Stage 2 past exam questions with full model answers and examiner comments for all subjects.', href: 'https://icanonlinetutors.com/ats-resources/' },
  { id: 6, title: 'ATS Past Questions — Stage 3 (2018–2024)', category: 'pastquestions', level: 'Stage 3', fileType: 'PDF', size: '11.7 MB', diet: '2018–2024', description: 'Comprehensive Stage 3 past question bank with detailed model answers from six examination years.', href: 'https://icanonlinetutors.com/ats-resources/' },
  { id: 7, title: 'ATS Examination Syllabus 2024/2025', category: 'syllabus', level: 'All Stages', fileType: 'PDF', size: '0.9 MB', diet: '2024/2025', description: 'Official ATS examination syllabus for all three stages for the 2024/2025 examination year.', href: 'https://icanonlinetutors.com/ats-resources/' },
  { id: 8, title: 'ATS Financial Accounting — Workbook', category: 'workbook', level: 'Stage 2', fileType: 'PDF', size: '3.6 MB', diet: '2024', description: 'Practical workbook with exercises, journal entries, trial balances, and financial statements for Financial Accounting Stage 2.', href: 'https://icanonlinetutors.com/ats-resources/' },
  { id: 9, title: '5 Proven Strategies to Pass ATS First Time', category: 'studytips', level: 'All Stages', fileType: 'Article', size: '—', diet: '2024', description: 'Practical, IOT-tested techniques from tutors and past students who cleared all three ATS stages without a repeat.', href: 'https://icanonlinetutors.com/ats-resources/' },
  { id: 10, title: 'From ATS to ICAN: Your Roadmap', category: 'studytips', level: 'All Stages', fileType: 'Article', size: '—', diet: '2024', description: 'A step-by-step guide on how to leverage your ATS qualification for exemptions and transition smoothly into the ICAN programme.', href: 'https://icanonlinetutors.com/ats-resources/' },
];

const LEVEL_BADGES = { 'Stage 1': 'stage1', 'Stage 2': 'stage2', 'Stage 3': 'stage3', 'All Stages': 'all' };

const ResourceIcon = ({ category }) => {
  if (category === 'studytips') return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
  );
  if (category === 'workbook') return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
  );
  if (category === 'pastquestions') return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
  );
  if (category === 'syllabus') return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/></svg>
  );
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
  );
};

export default function ATSResourcesPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = RESOURCES.filter((r) => {
    const matchCat = activeCategory === 'all' || r.category === activeCategory;
    const matchSearch = !searchQuery || r.title.toLowerCase().includes(searchQuery.toLowerCase()) || r.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <main className="resources-page ats-resources-page">
      <section className="resources-hero resources-hero--ats">
        <div className="container">
          <p className="section-label">Free Study Materials</p>
          <h1>ATS <span>Resources</span></h1>
          <p className="resources-hero__sub">Free ATS study texts, past questions, workbooks, and guides — created by IOT tutors to help you clear all three ATS stages.</p>
        </div>
      </section>

      <div className="resources-filter-bar">
        <div className="container">
          <div className="resources-filter-bar__inner">
            <div className="resources-search">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              <input type="search" placeholder="Search resources…" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} aria-label="Search ATS resources" />
            </div>
            <div className="resources-filter-tabs">
              {RESOURCE_CATEGORIES.map((cat) => (
                <button key={cat.id} className={`resources-filter-tab ${activeCategory === cat.id ? 'resources-filter-tab--active' : ''}`} onClick={() => setActiveCategory(cat.id)}>{cat.label}</button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <section className="resources-main section">
        <div className="container">
          <p className="resources-count">Showing <strong>{filtered.length}</strong> resource{filtered.length !== 1 ? 's' : ''}</p>
          {filtered.length === 0 ? (
            <div className="resources-empty">
              <p>No resources found for "<strong>{searchQuery}</strong>".</p>
              <button className="resources-reset-btn" onClick={() => { setSearchQuery(''); setActiveCategory('all'); }}>Clear filters</button>
            </div>
          ) : (
            <div className="resources-grid">
              {filtered.map((res) => (
                <article key={res.id} className="resource-card">
                  <div className="resource-card__icon-wrap"><ResourceIcon category={res.category} /></div>
                  <div className="resource-card__body">
                    <div className="resource-card__meta">
                      <span className={`resource-level-badge resource-level-badge--${LEVEL_BADGES[res.level] || 'all'}`}>{res.level}</span>
                      <span className={`resource-filetype${res.fileType === 'Article' ? ' resource-filetype--article' : ''}`}>{res.fileType !== 'Article' ? `${res.fileType} · ${res.size}` : 'Article'}</span>
                    </div>
                    <h3 className="resource-card__title">{res.title}</h3>
                    <p className="resource-card__desc">{res.description}</p>
                    <p className="resource-card__diet">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                      Diet / Year: {res.diet}
                    </p>
                  </div>
                  <a href={res.href} className="resource-card__download" target="_blank" rel="noreferrer" aria-label={`${res.fileType === 'Article' ? 'Read' : 'Download'} ${res.title}`}>
                    {res.fileType === 'Article' ? (
                      <><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>Read</>
                    ) : (
                      <><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>Download</>
                    )}
                  </a>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="resources-cta">
        <div className="container">
          <div className="resources-cta__inner">
            <div>
              <h2>Want expert guidance for your ATS exams?</h2>
              <p>Combine these free resources with IOT's structured ATS video courses and live tutoring for the best results.</p>
            </div>
            <div className="resources-cta__actions">
              <Link to="/ats" className="resources-cta-btn resources-cta-btn--primary">Browse ATS Courses</Link>
              <Link to="/contact" className="resources-cta-btn resources-cta-btn--outline">Talk to a Tutor</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
