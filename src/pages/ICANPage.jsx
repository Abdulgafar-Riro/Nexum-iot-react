import React, { useState } from 'react';
import './ICANPage.css';

const benefits = [
  {
    icon: '🌍',
    title: 'Global Recognition',
    desc: 'With your ICAN qualification, you can work anywhere as an accountant. The certification is recognized by employers globally.',
  },
  {
    icon: '🚀',
    title: 'Competitive Edge',
    desc: 'Opens the door to a vast range of exciting career opportunities in every sector of business and finance, both in Nigeria and internationally.',
  },
  {
    icon: '📜',
    title: 'Professional License',
    desc: 'You will become a licensed accountant. Your license is globally recognized and opens doors to senior financial roles.',
  },
  {
    icon: '💼',
    title: 'Boosts Career Worth',
    desc: 'ICAN membership significantly increases your earning potential and positions you as a trusted finance professional.',
  },
];

const levels = [
  {
    name: 'Foundation Level',
    sublabel: 'ICAN Foundation',
    plans: [
      {
        name: 'Basic',
        price: '₦10,000',
        period: '/Diet',
        features: [
          'Accessible on Laptop, Smartphone & Tablet',
          'Non-Downloadable Video Lectures on Mobile App',
          'ICAN Study Pack & Pathfinder',
          'Other Study Materials',
          'Access for 1 Diet',
        ],
        cta: 'Enroll Now',
        href: 'https://icanonlinetutors.com/app/courses?category=ican-basic',
      },
      {
        name: 'Standard',
        price: '₦15,000',
        period: '/Diet',
        highlight: true,
        features: [
          'Accessible on Laptop, Smartphone & Tablet',
          'Downloadable Video Lectures on Mobile App',
          'ICAN Study Pack & Pathfinder',
          'Other Study Materials',
          'Access for 1 Diet',
        ],
        cta: 'Enroll Now',
        href: 'https://icanonlinetutors.com/app/courses?category=ican-standard',
      },
      {
        name: 'Premium',
        price: '₦20,000',
        period: '/Diet',
        features: [
          'Accessible on Laptop, Smartphone & Tablet',
          'Downloadable Video Lectures on Mobile App',
          'Live Online Classes',
          'Discussion Group (WhatsApp & Teams)',
          'ICAN Study Pack & Pathfinder',
          'Other Study Materials',
          'Access for 1 Diet',
        ],
        cta: 'Enroll Now',
        href: 'https://icanonlinetutors.com/app/courses?category=ican-premium',
      },
      {
        name: 'Enterprise',
        price: 'Custom',
        period: '',
        features: [
          'Tailored for Businesses & Corporate Bodies',
          'Bulk enrollment discounts',
          'Dedicated account manager',
          'Progress tracking dashboard',
          'Custom payment plans',
        ],
        cta: 'Contact Us',
        href: '/contact',
      },
    ],
  },
];

const faqs = [
  {
    q: 'What is the minimum requirement to enroll for ICAN?',
    a: "The minimum requirement to enroll for the ICAN program is 5 O'level credits (including English and Mathematics) in not more than 2 sittings.",
  },
  {
    q: 'How are the classes delivered?',
    a: 'ICAN Online Tutors uses a combination of video lectures and live Microsoft Teams classes. You can watch the video lectures covering all topic areas and the live classes are conducted periodically.',
  },
  {
    q: 'Can I download the videos?',
    a: 'Yes — Standard and Premium plan subscribers can download videos on the mobile app and watch them without incurring data charges.',
  },
  {
    q: 'Is there a discussion forum?',
    a: 'Yes, there is a WhatsApp group that serves as a discussion forum for students and tutors. Important information is also shared in the group.',
  },
  {
    q: 'Are classes recorded?',
    a: 'Yes, all live classes are recorded and uploaded for your viewing at no additional cost.',
  },
];

export default function ICANPage() {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <main className="ican-page">
      {/* Hero */}
      <section className="ican-hero">
        <div className="container ican-hero__inner">
          <div className="ican-hero__text">
            <p className="section-label">Professional Qualification</p>
            <h1>Institute of Chartered Accountants of Nigeria (ICAN)</h1>
            <p>
              The ICAN qualification is recognized all over the world. Gain the professional license
              that opens doors to global career opportunities in finance and accounting.
            </p>
            <div className="ican-hero__btns">
              <a href="https://icanonlinetutors.com/app/courses?category=ican-premium" className="btn btn-primary" target="_blank" rel="noreferrer">
                Start Learning →
              </a>
              <a href="#ican-pricing" className="btn btn-outline">
                View Pricing
              </a>
            </div>
          </div>
          <div className="ican-hero__badge">
            <div className="ican-hero__badge-inner">
              <div className="ican-hero__badge-icon">🏆</div>
              <h3>ICAN Certified</h3>
              <p>Join 1,500+ alumni who have passed with IOT</p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="ican-benefits section">
        <div className="container">
          <p className="section-label">Why ICAN?</p>
          <h2 className="section-title">Benefits of <span>ICAN</span></h2>
          <div className="ican-benefits__grid">
            {benefits.map((b) => (
              <div key={b.title} className="ican-benefits__card">
                <div className="ican-benefits__icon">{b.icon}</div>
                <h3>{b.title}</h3>
                <p>{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Exam Structure */}
      <section className="ican-structure section">
        <div className="container">
          <p className="section-label">Exam Structure</p>
          <h2 className="section-title">ICAN Exam Levels</h2>
          <div className="ican-structure__grid">
            {[
              { level: 'Foundation', papers: 'ACA 1–3', color: '#e8f5d0' },
              { level: 'Skills', papers: 'ACA 4–7', color: '#d0eaff' },
              { level: 'Professional', papers: 'ACA 8–15', color: '#f5e8d0' },
            ].map((s) => (
              <div key={s.level} className="ican-structure__card" style={{ background: s.color }}>
                <h3>{s.level}</h3>
                <p>{s.papers}</p>
              </div>
            ))}
          </div>
          <p className="ican-structure__note">
            ICAN Online Tutors covers all three levels — Foundation, Skills &amp; Professional.
          </p>
        </div>
      </section>

      {/* Pricing */}
      <section className="ican-pricing section" id="ican-pricing">
        <div className="container">
          <p className="section-label">Plans</p>
          <h2 className="section-title">Choose Your <span>Plan</span></h2>
          <p className="ican-pricing__sub">
            Choose the perfect plan for your ICAN learning journey.
          </p>
          {levels.map((lvl) => (
            <div key={lvl.name} className="ican-pricing__level">
              <div className="ican-pricing__plans">
                {lvl.plans.map((plan) => (
                  <div
                    key={plan.name}
                    className={`ican-plan__card ${plan.highlight ? 'ican-plan__card--highlight' : ''}`}
                  >
                    {plan.highlight && <div className="ican-plan__badge">Most Popular</div>}
                    <h3 className="ican-plan__name">{plan.name}</h3>
                    <div className="ican-plan__price">
                      {plan.price}
                      {plan.period && <span>{plan.period}</span>}
                    </div>
                    <ul className="ican-plan__features">
                      {plan.features.map((f) => (
                        <li key={f}>
                          <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
                            <path d="M16.7 5.3a1 1 0 0 0-1.4 0L8 12.6 4.7 9.3a1 1 0 0 0-1.4 1.4l4 4a1 1 0 0 0 1.4 0l8-8a1 1 0 0 0 0-1.4z" fill="#7fb413"/>
                          </svg>
                          {f}
                        </li>
                      ))}
                    </ul>
                    <a
                      href={plan.href}
                      className={`btn ${plan.highlight ? 'btn-primary' : 'btn-outline'}`}
                      target={plan.href.startsWith('http') ? '_blank' : undefined}
                      rel="noreferrer"
                    >
                      {plan.cta}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="ican-faq section">
        <div className="container">
          <p className="section-label">Got Questions?</p>
          <h2 className="section-title">Frequently Asked <span>Questions</span></h2>
          <div className="ican-faq__list">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className={`ican-faq__item ${openFaq === i ? 'ican-faq__item--open' : ''}`}
              >
                <button
                  className="ican-faq__question"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  {faq.q}
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path d="M6 9l6 6 6-6" stroke="#7fb413" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
                {openFaq === i && <p className="ican-faq__answer">{faq.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="ican-cta">
        <div className="container ican-cta__inner">
          <h2>Ready to Become a Chartered Accountant?</h2>
          <p>
            The ICAN qualification is recognized all over the world. Start your journey today with
            Nigeria's leading online tutoring platform.
          </p>
          <a
            href="https://icanonlinetutors.com/app/signup"
            className="btn btn-primary"
            target="_blank"
            rel="noreferrer"
          >
            Sign Up For Free →
          </a>
        </div>
      </section>
    </main>
  );
}
