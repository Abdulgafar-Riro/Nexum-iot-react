import React, { useState } from 'react';
import './ATSPage.css';

const BenefitIcons = {
  0: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
    </svg>
  ),
  1: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/>
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
    </svg>
  ),
  2: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
    </svg>
  ),
  3: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>
    </svg>
  ),
};

const benefits = [
  {
    title: 'Join Professional Body',
    desc: 'Become a member of a recognized professional accounting body and gain credibility in your field.',
  },
  {
    title: 'Nationwide Recognition',
    desc: 'Your ATS qualification is recognized by employers across Nigeria, opening doors to accounting roles nationwide.',
  },
  {
    title: 'Stepping Stone',
    desc: 'Once you complete ATS, you are exempted from Foundation level papers and 2 Skills level papers in ICAN — only 9 papers left instead of 15.',
  },
  {
    title: 'Studies Advancement',
    desc: 'ATS can be used to gain Direct Entry into 200L in some universities, as well as to study HND in some polytechnics.',
  },
];

const atsFaqs = [
  { q: "What is the minimum entry requirement for ATS?", a: "The minimum requirement to enroll for the ATS program is O'level in 1 or 2 sittings." },
  { q: 'How many levels does ATS have?', a: 'ATS consists of three levels: ATS 1, ATS 2, and ATS 3.' },
  { q: 'Can I download the video lectures?', a: 'Yes, you can download the videos on the mobile app and watch without incurring data charges.' },
  { q: 'Is there a student discussion group?', a: 'Yes, there is a WhatsApp group that serves as a discussion forum for students and tutors. Important information is also passed in the group.' },
  { q: 'Are live classes recorded?', a: 'Yes, all live classes are recorded and uploaded for your viewing at no additional cost.' },
  { q: 'How do I contact admin?', a: 'You can chat with admin on 07044576011 or 09056167080.' },
];

const pricingLevels = [
  {
    level: 'ATS 1',
    plans: [
      { name: 'Basic Plan', price: 'Affordable', features: ['Accessible on Laptop, Smartphone & Tablet','Video Lectures (non-downloadable on mobile)','Lesson Notes','Study Pack & Pathfinder','Other Study Materials','Revision Video Support','Access for 1 Diet'], href: 'https://icanonlinetutors.com/app/courses?category=ats-basic-plan' },
      { name: 'Premium Plan', price: 'Best Value', highlight: true, features: ['Accessible on Laptop, Smartphone & Tablet','Downloadable Video Lectures on Mobile App','Live Online Classes','WhatsApp Discussion Group','Lesson Notes','Study Pack & Pathfinder','Other Study Materials','Access for 1 Diet'], href: 'https://icanonlinetutors.com/app/courses?category=ats-standard-plan' },
    ],
  },
  {
    level: 'ATS 2',
    plans: [
      { name: 'Basic Plan', price: 'Affordable', features: ['Accessible on Laptop, Smartphone & Tablet','Video Lectures (non-downloadable on mobile)','Lesson Notes','Study Pack & Pathfinder','Other Study Materials','Access for 1 Diet'], href: 'https://icanonlinetutors.com/app/courses?category=ats-basic-plan' },
      { name: 'Premium Plan', price: 'Best Value', highlight: true, features: ['Accessible on Laptop, Smartphone & Tablet','Downloadable Video Lectures on Mobile App','Live Online Classes','WhatsApp Discussion Group','Lesson Notes & Study Pack','Other Study Materials','Access for 1 Diet'], href: 'https://icanonlinetutors.com/app/courses?category=ats-standard-plan' },
    ],
  },
  {
    level: 'ATS 3',
    plans: [
      { name: 'Basic Plan', price: 'Affordable', features: ['Accessible on Laptop, Smartphone & Tablet','Video Lectures (non-downloadable on mobile)','Lesson Notes','Study Pack & Pathfinder','Other Study Materials','Access for 1 Diet'], href: 'https://icanonlinetutors.com/app/courses?category=ats-basic-plan' },
      { name: 'Premium Plan', price: 'Best Value', highlight: true, features: ['Accessible on Laptop, Smartphone & Tablet','Downloadable Video Lectures','Live Online Classes','WhatsApp Discussion Group','Lesson Notes & Study Pack','Other Study Materials','Access for 1 Diet'], href: 'https://icanonlinetutors.com/app/courses?category=ats-standard-plan' },
    ],
  },
];

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M16.7 5.3a1 1 0 0 0-1.4 0L8 12.6 4.7 9.3a1 1 0 0 0-1.4 1.4l4 4a1 1 0 0 0 1.4 0l8-8a1 1 0 0 0 0-1.4z" fill="#7fb413"/>
  </svg>
);

const ChevronIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M6 9l6 6 6-6" stroke="#7fb413" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export default function ATSPage() {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <main className="ats-page">
      {/* Hero */}
      <section className="ats-hero">
        <div className="container ats-hero__inner">
          <div className="ats-hero__text">
            <p className="section-label">Professional Qualification</p>
            <h1>Accounting Technician Scheme (ATS)</h1>
            <p>
              The ATS program is designed for individuals who want to build a strong foundation in
              accounting and finance. Gain a nationally recognized qualification and take the
              fast-track path to full ICAN certification.
            </p>
            <div className="ats-hero__btns">
              <a href="https://icanonlinetutors.com/app/courses?category=ats-standard-plan" className="btn btn-primary" target="_blank" rel="noreferrer">
                Start Learning
                <svg width="14" height="14" viewBox="0 0 320 512" fill="currentColor" aria-hidden="true"><path d="M285.476 272.971L91.132 467.314c-9.373 9.373-24.569 9.373-33.941 0l-22.667-22.667c-9.357-9.357-9.375-24.522-.04-33.901L188.505 256 34.484 101.255c-9.335-9.379-9.317-24.544.04-33.901l22.667-22.667c9.373-9.373 24.569-9.373 33.941 0L285.475 239.03c9.373 9.372 9.373 24.568.001 33.941z"/></svg>
              </a>
              <a href="#ats-pricing" className="btn btn-outline">View Plans</a>
            </div>
          </div>
          <div className="ats-hero__stats">
            <div className="ats-hero__stat"><span className="ats-hero__stat-num">3</span><span className="ats-hero__stat-label">ATS Levels</span></div>
            <div className="ats-hero__stat"><span className="ats-hero__stat-num">9</span><span className="ats-hero__stat-label">ICAN Papers Saved</span></div>
            <div className="ats-hero__stat"><span className="ats-hero__stat-num">100%</span><span className="ats-hero__stat-label">Online Access</span></div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="ats-benefits section">
        <div className="container">
          <p className="section-label">Why ATS?</p>
          <h2 className="section-title">Benefits of <span>ATS</span></h2>
          <div className="ats-benefits__grid">
            {benefits.map((b, i) => (
              <div key={b.title} className="ats-benefits__card">
                <div className="ats-benefits__icon">{BenefitIcons[i]}</div>
                <h3>{b.title}</h3>
                <p>{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="ats-how section">
        <div className="container">
          <p className="section-label">Our Approach</p>
          <h2 className="section-title">How We Prepare <span>You</span></h2>
          <div className="ats-how__grid">
            {[
              { num: '01', title: 'Video Lectures', desc: 'Watch pre-recorded HD video lectures covering all topic areas for each ATS level, accessible on any device.' },
              { num: '02', title: 'Live Classes', desc: 'Join periodic live Microsoft Teams classes with experienced tutors who answer questions in real time.' },
              { num: '03', title: 'Study Materials', desc: 'Access ATS study packs, lesson notes, pathfinders, past questions and other recommended texts.' },
              { num: '04', title: 'Community Support', desc: 'Get mentored in dedicated WhatsApp groups where tutors share tips, resources and important updates.' },
            ].map((step) => (
              <div key={step.num} className="ats-how__card">
                <div className="ats-how__num">{step.num}</div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="ats-pricing section" id="ats-pricing">
        <div className="container">
          <p className="section-label">Pricing Plans</p>
          <h2 className="section-title">Choose Your <span>Plan</span></h2>
          {pricingLevels.map((lvl) => (
            <div key={lvl.level} className="ats-pricing__level">
              <h3 className="ats-pricing__level-title">{lvl.level}</h3>
              <div className="ats-pricing__plans">
                {lvl.plans.map((plan) => (
                  <div key={plan.name} className={`ats-plan__card ${plan.highlight ? 'ats-plan__card--highlight' : ''}`}>
                    {plan.highlight && <div className="ats-plan__badge">Recommended</div>}
                    <h4 className="ats-plan__name">{plan.name}</h4>
                    <div className="ats-plan__tag">{plan.price}</div>
                    <ul className="ats-plan__features">
                      {plan.features.map((f) => (
                        <li key={f}><CheckIcon />{f}</li>
                      ))}
                    </ul>
                    <a href={plan.href} className={`btn ${plan.highlight ? 'btn-primary' : 'btn-outline'}`} target="_blank" rel="noreferrer">
                      Enroll Now
                    </a>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="ats-faq section">
        <div className="container">
          <p className="section-label">Got Questions?</p>
          <h2 className="section-title">Frequently Asked <span>Questions</span></h2>
          <div className="ats-faq__list">
            {atsFaqs.map((faq, i) => (
              <div key={i} className={`ats-faq__item ${openFaq === i ? 'ats-faq__item--open' : ''}`}>
                <button className="ats-faq__question" onClick={() => setOpenFaq(openFaq === i ? null : i)} aria-expanded={openFaq === i}>
                  {faq.q}
                  <ChevronIcon />
                </button>
                {openFaq === i && <p className="ats-faq__answer">{faq.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="ats-cta">
        <div className="container ats-cta__inner">
          <h2>Start Your ATS Journey Today</h2>
          <p>Join the IOT family and be the first to learn about our juicy offers and updates.</p>
          <a href="https://icanonlinetutors.com/app/signup" className="btn btn-primary" target="_blank" rel="noreferrer">
            Sign Up For Free
            <svg width="14" height="14" viewBox="0 0 320 512" fill="currentColor" aria-hidden="true"><path d="M285.476 272.971L91.132 467.314c-9.373 9.373-24.569 9.373-33.941 0l-22.667-22.667c-9.357-9.357-9.375-24.522-.04-33.901L188.505 256 34.484 101.255c-9.335-9.379-9.317-24.544.04-33.901l22.667-22.667c9.373-9.373 24.569-9.373 33.941 0L285.475 239.03c9.373 9.372 9.373 24.568.001 33.941z"/></svg>
          </a>
        </div>
      </section>
    </main>
  );
}
