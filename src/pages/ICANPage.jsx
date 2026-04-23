import React, { useState } from "react";
import "./ICANPage.css";

const BenefitIcons = [
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    aria-hidden="true"
  >
    <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
  </svg>,
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="10" />
    <line x1="2" y1="12" x2="22" y2="12" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </svg>,
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    aria-hidden="true"
  >
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>,
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    aria-hidden="true"
  >
    <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
  </svg>,
];

const benefits = [
  {
    title: "Boosts your career worth",
    desc: "ICAN gives you an edge and stands you out as a professional in such a field. This will help you know what the professional practice entails and what path you should take.",
  },
  {
    title: "Global recognition",
    desc: "Another benefit of an ICAN member is that you will have a global recognition — with your accounting professional qualification, you can work anywhere as an accountant. You can practice anywhere and be recognized.",
  },
  {
    title: "Competitive edge",
    desc: "It opens the door to a vast range of exciting career opportunities, in every sector of business and finance, both in Nigeria and internationally. Chartered Accountants are in constant demand both at home and abroad.",
  },
  {
    title: "Professional license",
    desc: "You will become a licensed accountant. And your license is globally recognized.",
  },
];

const planFeatures = {
  basic: [
    { ok: true, label: "Accessible on Laptop, Smartphone and Tablet" },
    { ok: true, label: "Non-Downloadable Video Lectures on Mobile Apps" },
    { ok: true, label: "Lesson Notes" },
    { ok: true, label: "ICAN Study Pack & Pathfinder" },
    { ok: true, label: "Ads" },
    { ok: true, label: "Other Study Materials" },
    { ok: true, label: "Support" },
    { ok: true, label: "Access for 1 Diet" },
    { ok: true, label: "Quizzes" },
  ],
  standard: [
    { ok: true, label: "Accessible on Laptop, Smartphone and Tablet" },
    { ok: true, label: "Downloadable Video Lectures on Mobile Apps" },
    { ok: true, label: "Lesson Notes" },
    { ok: true, label: "ICAN Study Pack & Pathfinder" },
    { ok: true, label: "Other Study Materials" },
    { ok: true, label: "Support" },
    { ok: true, label: "Access for 1 Diet" },
    { ok: true, label: "Quizzes" },
  ],
  premium: [
    { ok: true, label: "Accessible on Laptop, Smartphone and Tablet" },
    { ok: true, label: "Downloadable Video Lectures on Mobile Apps" },
    { ok: true, label: "Live Online Classes" },
    { ok: true, label: "Lesson Notes" },
    { ok: true, label: "Discussion Group" },
    { ok: true, label: "ICAN Study Pack & Pathfinder" },
    { ok: true, label: "Other Study Materials" },
    { ok: false, label: "No Ads" },
    { ok: true, label: "Revision Class" },
    { ok: true, label: "Support" },
    { ok: true, label: "Mock Exams" },
    { ok: true, label: "Access for 1 Diet" },
    { ok: true, label: "Quizzes" },
  ],
  enterprise: [
    { ok: true, label: "Corporate Training" },
    { ok: true, label: "Group Training" },
    { ok: true, label: "Business Consultation" },
    { ok: true, label: "One-on-One Training" },
    { ok: true, label: "Physical Training" },
    { ok: true, label: "Online Training" },
    { ok: true, label: "Hybrid Training" },
    { ok: true, label: "Top Professionals" },
    { ok: true, label: "Executive Training" },
    { ok: true, label: "Based on your request" },
  ],
};

const CheckIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 20 20"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M16.7 5.3a1 1 0 0 0-1.4 0L8 12.6 4.7 9.3a1 1 0 0 0-1.4 1.4l4 4a1 1 0 0 0 1.4 0l8-8a1 1 0 0 0 0-1.4z"
      fill="#7fb413"
    />
  </svg>
);

const XIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 20 20"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M15 5L5 15M5 5l10 10"
      stroke="#d94040"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

function PricingCard({
  name,
  price,
  period,
  features,
  highlight,
  cta,
  href,
  enterprise,
}) {
  return (
    <div
      className={`ican-plan${highlight ? " ican-plan--highlight" : ""}${enterprise ? " ican-plan--enterprise" : ""}`}
    >
      <div className="ican-plan__head">
        <h4 className="ican-plan__name">{name}</h4>
        {enterprise ? (
          <p className="ican-plan__tailored">Tailored for Businesses</p>
        ) : (
          <p className="ican-plan__price">
            Starting {price}
            <span>{period}</span>
          </p>
        )}
      </div>
      <ul className="ican-plan__features">
        {features.map((f) => (
          <li key={f.label} className={f.ok ? "" : "ican-plan__feature--no"}>
            <span className="ican-plan__icon">
              {f.ok ? <CheckIcon /> : <XIcon />}
            </span>
            {f.label}
          </li>
        ))}
      </ul>
      <a
        href={href}
        className={`btn ${highlight ? "btn-primary" : "btn-outline-green"} ican-plan__btn`}
        target="_blank"
        rel="noreferrer"
      >
        {cta}
      </a>
    </div>
  );
}

const tabs = ["ICAN Foundation", "ICAN Skills", "ICAN Professional"];

const levelConfig = {
  "ICAN Foundation": {
    label: "Foundation Level",
    desc: "Choose the perfect plan for your foundation learning journey with ICAN",
    basicHref:
      "https://icanonlinetutors.com/app/courses?category=ican-basic&sub-category=foundation-basic",
    standardHref:
      "https://icanonlinetutors.com/app/courses?category=ican-standard&sub-category=foundation-standard",
    premiumHref:
      "https://icanonlinetutors.com/app/courses?category=ican-premium&sub-category=foundation-premium",
  },
  "ICAN Skills": {
    label: "Skills Level",
    desc: "Choose the perfect plan for your skills learning journey with ICAN",
    basicHref:
      "https://icanonlinetutors.com/app/courses?category=ican-basic-plan&sub-category=skills-basic-plan",
    standardHref:
      "https://icanonlinetutors.com/app/courses?category=ican-standard-plan&sub-category=skills-standard-plan",
    premiumHref:
      "https://icanonlinetutors.com/app/courses?category=ican-premium-plan&sub-category=skills-premium-plan",
  },
  "ICAN Professional": {
    label: "Professional Level",
    desc: "Choose the perfect plan for your professional learning journey with ICAN",
    basicHref: "https://icanonlinetutors.com/app/courses?category=ican-basic",
    standardHref:
      "https://icanonlinetutors.com/app/courses?category=ican-standard",
    premiumHref:
      "https://icanonlinetutors.com/app/courses?category=ican-premium",
  },
};

export default function ICANPage() {
  const [activeTab, setActiveTab] = useState("ICAN Foundation");
  const level = levelConfig[activeTab];

  return (
    <main className="ican-page">
      <section className="ican-hero">
        <div className="container">
          <h1 className="ican-hero__title">
            Institute of Chartered Accountants of Nigeria (ICAN)
          </h1>
        </div>
      </section>

      <section className="ican-benefits section">
        <div className="container">
          <h2 className="ican-benefits__title">Benefits of ICAN</h2>
          <div className="ican-benefits__grid">
            {benefits.map((b, i) => (
              <div key={b.title} className="ican-benefit__card">
                <div className="ican-benefit__icon-wrap">{BenefitIcons[i]}</div>
                <h3>{b.title}</h3>
                <p>{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ican-pricing section">
        <div className="container">
          <div className="ican-tabs" role="tablist">
            {tabs.map((tab) => (
              <button
                key={tab}
                role="tab"
                aria-selected={activeTab === tab}
                className={`ican-tab${activeTab === tab ? " ican-tab--active" : ""}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="ican-level__head">
            <h2>{level.label}</h2>
            <p>{level.desc}</p>
          </div>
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
