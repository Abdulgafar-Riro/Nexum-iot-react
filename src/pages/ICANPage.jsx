import React, { useState } from 'react';
import './ICANPage.css';

const benefits = [
  {
    title: 'Boosts your career worth',
    desc: 'ICAN gives you an edge and stands you out as a professional in such a field. This will help you know what the professional practice entails and what path you should take.',
  },
  {
    title: 'Global recognition',
    desc: 'Another benefit of an ICAN member is that you will have a global recognition – meaning; with your accounting professional qualification, you can work anywhere as an accountant. You can practice anywhere and be recognized.',
  },
  {
    title: 'Competitive edge',
    desc: 'It opens the door to a vast range of exciting career opportunities, in every sector of business and finance, both in Nigeria and internationally. Chartered Accountants are in constant demand both at home and abroad.',
  },
  {
    title: 'Professional license',
    desc: 'You will become a licensed accountant. And your license is globally recognized.',
  },
];

const planFeatures = {
  basic: [
    { ok: true, label: 'Accessible on Laptop, Smartphone and Tablet' },
    { ok: true, label: 'Non-Downloadable Video Lectures on Mobile Apps' },
    { ok: true, label: 'Lesson Notes' },
    { ok: true, label: 'ICAN Study Pack & Pathfinder' },
    { ok: true, label: 'Ads' },
    { ok: true, label: 'Other Study Materials' },
    { ok: true, label: 'Support' },
    { ok: true, label: 'Access for 1 Diet' },
    { ok: true, label: 'Quizzes' },
  ],
  standard: [
    { ok: true, label: 'Accessible on Laptop, Smartphone and Tablet' },
    { ok: true, label: 'Downloadable Video Lectures on Mobile Apps' },
    { ok: true, label: 'Lesson Notes' },
    { ok: true, label: 'ICAN Study Pack & Pathfinder' },
    { ok: true, label: 'Other Study Materials' },
    { ok: true, label: 'Support' },
    { ok: true, label: 'Access for 1 Diet' },
    { ok: true, label: 'Quizzes' },
  ],
  premium: [
    { ok: true, label: 'Accessible on Laptop, Smartphone and Tablet' },
    { ok: true, label: 'Downloadable Video Lectures on Mobile Apps' },
    { ok: true, label: 'Live Online Classes' },
    { ok: true, label: 'Lesson Notes' },
    { ok: true, label: 'Discussion Group' },
    { ok: true, label: 'ICAN Study Pack & Pathfinder' },
    { ok: true, label: 'Other Study Materials' },
    { ok: false, label: 'No Ads' },
    { ok: true, label: 'Revision Class' },
    { ok: true, label: 'Support' },
    { ok: true, label: 'Mock Exams' },
    { ok: true, label: 'Access for 1 Diet' },
    { ok: true, label: 'Quizzes' },
  ],
  enterprise: [
    { ok: true, label: 'Corporate Training' },
    { ok: true, label: 'Group Training' },
    { ok: true, label: 'Business Consultation' },
    { ok: true, label: 'One-on-One Training' },
    { ok: true, label: 'Physical Training' },
    { ok: true, label: 'Online Training' },
    { ok: true, label: 'Hybrid Training' },
    { ok: true, label: 'Top Professionals' },
    { ok: true, label: 'Executive Training' },
    { ok: true, label: 'Based on your request' },
  ],
};

function PricingCard({ name, price, period, features, highlight, cta, href, enterprise }) {
  return (
    <div className={`ican-plan${highlight ? ' ican-plan--highlight' : ''}${enterprise ? ' ican-plan--enterprise' : ''}`}>
      <div className="ican-plan__head">
        <h4 className="ican-plan__name">{name}</h4>
        {enterprise ? (
          <p className="ican-plan__tailored">Tailored for Businesses</p>
        ) : (
          <p className="ican-plan__price">
            Starting {price}<span>{period}</span>
          </p>
        )}
      </div>
      <ul className="ican-plan__features">
        {features.map((f) => (
          <li key={f.label} className={f.ok ? '' : 'ican-plan__feature--no'}>
            <span className={`ican-plan__icon ${f.ok ? 'ican-plan__icon--check' : 'ican-plan__icon--x'}`}>
              {f.ok ? '✓' : '✗'}
            </span>
            {f.label}
          </li>
        ))}
      </ul>
      <a
        href={href}
        className={`btn ${highlight ? 'btn-primary' : 'btn-outline-green'} ican-plan__btn`}
        target="_blank"
        rel="noreferrer"
      >
        {cta}
      </a>
    </div>
  );
}

const tabs = ['ICAN Foundation', 'ICAN Skills', 'ICAN Professional'];

const levelConfig = {
  'ICAN Foundation': {
    label: 'Foundation Level',
    desc: 'Choose the perfect plan for your foundation learning journey with ICAN',
    basicHref: 'https://icanonlinetutors.com/app/courses?category=ican-basic&sub-category=foundation-basic',
    standardHref: 'https://icanonlinetutors.com/app/courses?category=ican-standard&sub-category=foundation-standard',
    premiumHref: 'https://icanonlinetutors.com/app/courses?category=ican-premium&sub-category=foundation-premium',
  },
  'ICAN Skills': {
    label: 'Skills Level',
    desc: 'Choose the perfect plan for your skills learning journey with ICAN',
    basicHref: 'https://icanonlinetutors.com/app/courses?category=ican-basic-plan&sub-category=skills-basic-plan',
    standardHref: 'https://icanonlinetutors.com/app/courses?category=ican-standard-plan&sub-category=skills-standard-plan',
    premiumHref: 'https://icanonlinetutors.com/app/courses?category=ican-premium-plan&sub-category=skills-premium-plan',
  },
  'ICAN Professional': {
    label: 'Professional Level',
    desc: 'Choose the perfect plan for your professional learning journey with ICAN',
    basicHref: 'https://icanonlinetutors.com/app/courses?category=ican-basic',
    standardHref: 'https://icanonlinetutors.com/app/courses?category=ican-standard',
    premiumHref: 'https://icanonlinetutors.com/app/courses?category=ican-premium',
  },
};

export default function ICANPage() {
  const [activeTab, setActiveTab] = useState('ICAN Foundation');
  const level = levelConfig[activeTab];

  return (
    <main className="ican-page">

      {/* ── HERO ── */}
      <section className="ican-hero">
        <div className="container">
          <h2>Institute of Chartered Accountants of Nigeria (ICAN)</h2>
        </div>
      </section>

      {/* ── BENEFITS ── */}
      <section className="ican-benefits section">
        <div className="container">
          <h2 className="ican-benefits__title">Benefits of ICAN</h2>
          <div className="ican-benefits__grid">
            {benefits.map((b) => (
              <div key={b.title} className="ican-benefit__card">
                <div className="ican-benefit__icon-wrap">
                  <span className="ican-benefit__icon">✦</span>
                </div>
                <h3>{b.title}</h3>
                <p>{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING TABS ── */}
      <section className="ican-pricing section">
        <div className="container">
          {/* Tabs */}
          <div className="ican-tabs" role="tablist">
            {tabs.map((tab) => (
              <button
                key={tab}
                role="tab"
                aria-selected={activeTab === tab}
                className={`ican-tab${activeTab === tab ? ' ican-tab--active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Level heading */}
          <div className="ican-level__head">
            <h2>{level.label}</h2>
            <p>{level.desc}</p>
          </div>

          {/* Plans grid */}
          <div className="ican-plans__grid">
            <PricingCard
              name="Basic"
              price="₦10,000"
              period="/Diet"
              features={planFeatures.basic}
              cta="Choose Plan"
              href={level.basicHref}
            />
            <PricingCard
              name="Standard"
              price="₦15,000"
              period="/Diet"
              features={planFeatures.standard}
              highlight
              cta="Choose Plan"
              href={level.standardHref}
            />
            <PricingCard
              name="Premium"
              price="₦20,000"
              period="/Diet"
              features={planFeatures.premium}
              cta="Choose Plan"
              href={level.premiumHref}
            />
            <PricingCard
              name="Enterprise"
              enterprise
              features={planFeatures.enterprise}
              cta="Chat for Quote"
              href="http://wa.me/2347044576011"
            />
          </div>
        </div>
      </section>

    </main>
  );
}
