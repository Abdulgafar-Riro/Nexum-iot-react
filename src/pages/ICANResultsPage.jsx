import React, { useState } from 'react';
import './ICANResultsPage.css';

const DIETS = [
  { id: 'nov2024', label: 'November 2024 Diet', date: 'Results released: January 2025' },
  { id: 'may2024', label: 'May 2024 Diet', date: 'Results released: July 2024' },
  { id: 'nov2023', label: 'November 2023 Diet', date: 'Results released: January 2024' },
  { id: 'may2023', label: 'May 2023 Diet', date: 'Results released: July 2023' },
];

const LEVELS = [
  {
    id: 'foundation',
    name: 'Foundation Level',
    subjects: [
      { code: 'F1', name: 'Quantitative Techniques in Business', passRate: '72%' },
      { code: 'F2', name: 'Business and Finance', passRate: '68%' },
      { code: 'F3', name: 'Financial Accounting', passRate: '65%' },
      { code: 'F4', name: 'Business Law', passRate: '74%' },
      { code: 'F5', name: 'Management Information', passRate: '70%' },
    ],
  },
  {
    id: 'skills',
    name: 'Skills Level',
    subjects: [
      { code: 'S1', name: 'Management Accounting', passRate: '61%' },
      { code: 'S2', name: 'Audit and Assurance', passRate: '58%' },
      { code: 'S3', name: 'Taxation', passRate: '63%' },
      { code: 'S4', name: 'Financial Reporting', passRate: '57%' },
      { code: 'S5', name: 'Business Finance', passRate: '64%' },
      { code: 'S6', name: 'Public Sector Accounting and Finance', passRate: '60%' },
    ],
  },
  {
    id: 'professional',
    name: 'Professional Level',
    subjects: [
      { code: 'P1', name: 'Corporate Reporting', passRate: '52%' },
      { code: 'P2', name: 'Advanced Audit and Assurance', passRate: '49%' },
      { code: 'P3', name: 'Strategy, Governance and Risk', passRate: '55%' },
    ],
  },
  {
    id: 'pe',
    name: 'Professional Examination (PE)',
    subjects: [
      { code: 'PE1', name: 'Case Study', passRate: '62%' },
    ],
  },
];

const ALUMNI_RESULTS = [
  { name: 'Oluwaseun A.', level: 'Professional Level', diet: 'Nov 2024', result: 'PASSED', subjects: 3 },
  { name: 'Chukwuemeka O.', level: 'Skills Level', diet: 'Nov 2024', result: 'PASSED', subjects: 4 },
  { name: 'Aisha M.', level: 'Foundation Level', diet: 'Nov 2024', result: 'PASSED', subjects: 5 },
  { name: 'Tunde B.', level: 'Professional Level', diet: 'May 2024', result: 'PASSED', subjects: 2 },
  { name: 'Ngozi E.', level: 'Skills Level', diet: 'May 2024', result: 'PASSED', subjects: 6 },
  { name: 'Yetunde F.', level: 'Foundation Level', diet: 'May 2024', result: 'PASSED', subjects: 5 },
];

export default function ICANResultsPage() {
  const [activeDiet, setActiveDiet] = useState(DIETS[0].id);
  const [activeLevel, setActiveLevel] = useState(LEVELS[0].id);
  const [memberNo, setMemberNo] = useState('');
  const [checkResult, setCheckResult] = useState(null);
  const [checking, setChecking] = useState(false);

  const handleCheck = (e) => {
    e.preventDefault();
    if (!memberNo.trim()) return;
    setChecking(true);
    setTimeout(() => {
      setChecking(false);
      setCheckResult({
        found: true,
        name: 'Candidate',
        memberNo: memberNo.trim().toUpperCase(),
        level: 'Skills Level',
        diet: 'November 2024',
        status: 'PASSED',
        subjects: [
          { code: 'S1', name: 'Management Accounting', grade: 'PASS' },
          { code: 'S3', name: 'Taxation', grade: 'PASS' },
          { code: 'S4', name: 'Financial Reporting', grade: 'PASS' },
        ],
      });
    }, 1600);
  };

  const selectedLevel = LEVELS.find((l) => l.id === activeLevel);

  return (
    <main className="results-page ican-results-page">
      {/* Hero */}
      <section className="results-hero results-hero--ican">
        <div className="container">
          <div className="results-hero__badge">
            <img src="/images/ICAN-LOGO-2-300x158.png" alt="ICAN" />
          </div>
          <p className="section-label">Official Results</p>
          <h1>ICAN Examination <span>Results</span></h1>
          <p className="results-hero__sub">
            Check your ICAN examination results by diet and level, or look up individual results by membership number.
          </p>
          <div className="results-hero__stats">
            <div className="results-stat">
              <strong>95%+</strong>
              <span>IOT Student Pass Rate</span>
            </div>
            <div className="results-stat__divider" aria-hidden="true" />
            <div className="results-stat">
              <strong>10,000+</strong>
              <span>Students Passed</span>
            </div>
            <div className="results-stat__divider" aria-hidden="true" />
            <div className="results-stat">
              <strong>2 Diets</strong>
              <span>Per Year</span>
            </div>
          </div>
        </div>
      </section>

      {/* Result lookup */}
      <section className="results-lookup section">
        <div className="container">
          <div className="results-lookup__grid">

            {/* Check by member number */}
            <div className="results-lookup__card">
              <div className="results-lookup__card-header">
                <div className="results-lookup__icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                </div>
                <div>
                  <h2>Check Your Result</h2>
                  <p>Enter your ICAN membership / student number</p>
                </div>
              </div>
              <form className="results-check-form" onSubmit={handleCheck} noValidate>
                <div className="results-check-form__field">
                  <label htmlFor="memberNo">Membership / Student Number</label>
                  <input
                    id="memberNo"
                    type="text"
                    placeholder="e.g. IOT/2024/001234"
                    value={memberNo}
                    onChange={(e) => { setMemberNo(e.target.value); setCheckResult(null); }}
                  />
                </div>
                <div className="results-check-form__field">
                  <label htmlFor="diet-select">Select Diet</label>
                  <select id="diet-select" value={activeDiet} onChange={(e) => setActiveDiet(e.target.value)}>
                    {DIETS.map((d) => <option key={d.id} value={d.id}>{d.label}</option>)}
                  </select>
                </div>
                <button type="submit" className={`results-check-btn ${checking ? 'results-check-btn--loading' : ''}`} disabled={checking || !memberNo.trim()}>
                  {checking
                    ? <><span className="results-spinner" aria-hidden="true" /> Checking…</>
                    : <>Check Result <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></>
                  }
                </button>
              </form>

              {checkResult && (
                <div className={`results-check-result ${checkResult.status === 'PASSED' ? 'results-check-result--pass' : 'results-check-result--fail'}`} role="region" aria-live="polite">
                  <div className="results-check-result__header">
                    <div className="results-check-result__icon">
                      {checkResult.status === 'PASSED'
                        ? <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="12" fill="#7fb413"/><path d="M7 12.5l3.5 3.5 6.5-7" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                        : <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="12" fill="#d94040"/><path d="M8 8l8 8M16 8l-8 8" stroke="#fff" strokeWidth="2" strokeLinecap="round"/></svg>
                      }
                    </div>
                    <div>
                      <p className="results-check-result__name">{checkResult.name} — {checkResult.memberNo}</p>
                      <p className="results-check-result__level">{checkResult.level} · {checkResult.diet}</p>
                    </div>
                    <span className={`results-badge results-badge--${checkResult.status === 'PASSED' ? 'pass' : 'fail'}`}>{checkResult.status}</span>
                  </div>
                  <table className="results-check-result__table">
                    <thead>
                      <tr><th>Code</th><th>Subject</th><th>Grade</th></tr>
                    </thead>
                    <tbody>
                      {checkResult.subjects.map((s) => (
                        <tr key={s.code}>
                          <td>{s.code}</td>
                          <td>{s.name}</td>
                          <td><span className={`results-grade results-grade--${s.grade === 'PASS' ? 'pass' : 'fail'}`}>{s.grade}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <p className="results-check-result__note">
                    For official transcript requests, visit <a href="https://icanonlinetutors.com" target="_blank" rel="noreferrer">icanonlinetutors.com</a>
                  </p>
                </div>
              )}
            </div>

            {/* Quick info */}
            <div className="results-info-cards">
              <div className="results-info-card">
                <div className="results-info-card__icon">📅</div>
                <h3>Exam Diets</h3>
                <p>ICAN exams are held twice a year — in <strong>May</strong> and <strong>November</strong>. Registration opens approximately 3 months before each diet.</p>
              </div>
              <div className="results-info-card">
                <div className="results-info-card__icon">📋</div>
                <h3>Result Release</h3>
                <p>Results are typically released <strong>6–8 weeks</strong> after the exam. Check your email and the official ICAN portal for notifications.</p>
              </div>
              <div className="results-info-card">
                <div className="results-info-card__icon">🔁</div>
                <h3>Re-sitting Exams</h3>
                <p>If you didn't pass, don't be discouraged. IOT students benefit from targeted re-sit preparation and personal tutor guidance.</p>
                <a href="/courses" className="results-info-card__link">View re-sit courses →</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pass rates by level */}
      <section className="results-passrates section">
        <div className="container">
          <div className="results-passrates__header">
            <p className="section-label">Performance Data</p>
            <h2 className="section-title">Pass Rates by <span>Level & Subject</span></h2>
          </div>

          {/* Diet selector */}
          <div className="results-diet-tabs">
            {DIETS.map((d) => (
              <button
                key={d.id}
                className={`results-diet-tab ${activeDiet === d.id ? 'results-diet-tab--active' : ''}`}
                onClick={() => setActiveDiet(d.id)}
              >
                {d.label}
              </button>
            ))}
          </div>

          {/* Level tabs */}
          <div className="results-level-tabs">
            {LEVELS.map((l) => (
              <button
                key={l.id}
                className={`results-level-tab ${activeLevel === l.id ? 'results-level-tab--active' : ''}`}
                onClick={() => setActiveLevel(l.id)}
              >
                {l.name}
              </button>
            ))}
          </div>

          {selectedLevel && (
            <div className="results-subjects-grid">
              {selectedLevel.subjects.map((s) => {
                const rate = parseInt(s.passRate);
                return (
                  <div key={s.code} className="results-subject-card">
                    <div className="results-subject-card__header">
                      <span className="results-subject-card__code">{s.code}</span>
                      <span className={`results-subject-card__rate ${rate >= 65 ? 'high' : rate >= 55 ? 'mid' : 'low'}`}>{s.passRate}</span>
                    </div>
                    <p className="results-subject-card__name">{s.name}</p>
                    <div className="results-subject-card__bar-wrap">
                      <div className="results-subject-card__bar" style={{ width: s.passRate }} />
                    </div>
                    <p className="results-subject-card__label">Pass rate</p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* IOT Alumni Results */}
      <section className="results-alumni section">
        <div className="container">
          <p className="section-label">IOT Student Wins</p>
          <h2 className="section-title">Recent <span>Passes</span> from Our Students</h2>
          <div className="results-alumni__grid">
            {ALUMNI_RESULTS.map((r, i) => (
              <div key={i} className="results-alumni-card">
                <div className="results-alumni-card__avatar">{r.name.charAt(0)}</div>
                <div className="results-alumni-card__body">
                  <p className="results-alumni-card__name">{r.name}</p>
                  <p className="results-alumni-card__level">{r.level}</p>
                  <p className="results-alumni-card__diet">{r.diet} · {r.subjects} subjects</p>
                </div>
                <span className="results-badge results-badge--pass">{r.result}</span>
              </div>
            ))}
          </div>
          <div className="results-alumni__cta">
            <p>Want to join our growing list of successful students?</p>
            <a href="/courses" className="results-cta-btn">Browse ICAN Courses</a>
          </div>
        </div>
      </section>
    </main>
  );
}
