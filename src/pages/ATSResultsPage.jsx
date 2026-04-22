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
    id: 'stage1',
    name: 'Stage 1',
    subjects: [
      { code: 'ATS1', name: 'Business Communication', passRate: '78%' },
      { code: 'ATS2', name: 'Introduction to Accounting', passRate: '74%' },
      { code: 'ATS3', name: 'Business Mathematics', passRate: '70%' },
      { code: 'ATS4', name: 'Entrepreneurship and Business Development', passRate: '76%' },
    ],
  },
  {
    id: 'stage2',
    name: 'Stage 2',
    subjects: [
      { code: 'ATS5', name: 'Financial Accounting', passRate: '65%' },
      { code: 'ATS6', name: 'Cost Accounting', passRate: '62%' },
      { code: 'ATS7', name: 'Principles of Auditing', passRate: '60%' },
      { code: 'ATS8', name: 'Taxation', passRate: '63%' },
    ],
  },
  {
    id: 'stage3',
    name: 'Stage 3',
    subjects: [
      { code: 'ATS9', name: 'Management Accounting', passRate: '59%' },
      { code: 'ATS10', name: 'Financial Reporting & Interpretation', passRate: '56%' },
      { code: 'ATS11', name: 'Public Finance & Taxation', passRate: '61%' },
      { code: 'ATS12', name: 'Information Technology Application in Accounting', passRate: '67%' },
    ],
  },
];

const ALUMNI_RESULTS = [
  { name: 'Fatimah K.', level: 'Stage 3', diet: 'Nov 2024', result: 'PASSED', subjects: 4 },
  { name: 'Emmanuel U.', level: 'Stage 2', diet: 'Nov 2024', result: 'PASSED', subjects: 4 },
  { name: 'Blessing O.', level: 'Stage 1', diet: 'Nov 2024', result: 'PASSED', subjects: 4 },
  { name: 'Damilola A.', level: 'Stage 3', diet: 'May 2024', result: 'PASSED', subjects: 3 },
  { name: 'Samuel I.', level: 'Stage 2', diet: 'May 2024', result: 'PASSED', subjects: 4 },
  { name: 'Grace N.', level: 'Stage 1', diet: 'May 2024', result: 'PASSED', subjects: 4 },
];

export default function ATSResultsPage() {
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
        level: 'Stage 2',
        diet: 'November 2024',
        status: 'PASSED',
        subjects: [
          { code: 'ATS5', name: 'Financial Accounting', grade: 'PASS' },
          { code: 'ATS6', name: 'Cost Accounting', grade: 'PASS' },
          { code: 'ATS7', name: 'Principles of Auditing', grade: 'PASS' },
          { code: 'ATS8', name: 'Taxation', grade: 'PASS' },
        ],
      });
    }, 1600);
  };

  const selectedLevel = LEVELS.find((l) => l.id === activeLevel);

  return (
    <main className="results-page ats-results-page">
      {/* Hero */}
      <section className="results-hero results-hero--ats">
        <div className="container">
          <p className="section-label">Official Results</p>
          <h1>ATS Examination <span>Results</span></h1>
          <p className="results-hero__sub">
            Check your Accounting Technicians Scheme West Africa (ATS) examination results by diet and stage.
          </p>
          <div className="results-hero__stats">
            <div className="results-stat">
              <strong>93%+</strong>
              <span>IOT Student Pass Rate</span>
            </div>
            <div className="results-stat__divider" aria-hidden="true" />
            <div className="results-stat">
              <strong>5,000+</strong>
              <span>ATS Students Passed</span>
            </div>
            <div className="results-stat__divider" aria-hidden="true" />
            <div className="results-stat">
              <strong>3 Stages</strong>
              <span>To Completion</span>
            </div>
          </div>
        </div>
      </section>

      {/* Result lookup */}
      <section className="results-lookup section">
        <div className="container">
          <div className="results-lookup__grid">
            <div className="results-lookup__card">
              <div className="results-lookup__card-header">
                <div className="results-lookup__icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                </div>
                <div>
                  <h2>Check Your ATS Result</h2>
                  <p>Enter your ATS membership / student number</p>
                </div>
              </div>
              <form className="results-check-form" onSubmit={handleCheck} noValidate>
                <div className="results-check-form__field">
                  <label htmlFor="ats-memberNo">Membership / Student Number</label>
                  <input
                    id="ats-memberNo"
                    type="text"
                    placeholder="e.g. ATS/2024/001234"
                    value={memberNo}
                    onChange={(e) => { setMemberNo(e.target.value); setCheckResult(null); }}
                  />
                </div>
                <div className="results-check-form__field">
                  <label htmlFor="ats-diet">Select Diet</label>
                  <select id="ats-diet" value={activeDiet} onChange={(e) => setActiveDiet(e.target.value)}>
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
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="12" fill="#1e6fb5"/><path d="M7 12.5l3.5 3.5 6.5-7" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </div>
                    <div>
                      <p className="results-check-result__name">{checkResult.name} — {checkResult.memberNo}</p>
                      <p className="results-check-result__level">{checkResult.level} · {checkResult.diet}</p>
                    </div>
                    <span className="results-badge results-badge--pass">{checkResult.status}</span>
                  </div>
                  <table className="results-check-result__table">
                    <thead><tr><th>Code</th><th>Subject</th><th>Grade</th></tr></thead>
                    <tbody>
                      {checkResult.subjects.map((s) => (
                        <tr key={s.code}>
                          <td>{s.code}</td>
                          <td>{s.name}</td>
                          <td><span className="results-grade results-grade--pass">{s.grade}</span></td>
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

            <div className="results-info-cards">
              <div className="results-info-card">
                <div className="results-info-card__icon">📋</div>
                <h3>About ATS</h3>
                <p>ATS (Accounting Technicians Scheme) is a 3-stage professional exam for accounting technicians, awarded jointly by ICAN and ATSWA.</p>
              </div>
              <div className="results-info-card">
                <div className="results-info-card__icon">📅</div>
                <h3>Exam Dates</h3>
                <p>ATS exams run twice yearly in <strong>May</strong> and <strong>November</strong>. Candidates must register at least 8 weeks before the diet.</p>
              </div>
              <div className="results-info-card">
                <div className="results-info-card__icon">🚀</div>
                <h3>Next Steps After ATS</h3>
                <p>Successful ATS graduates can proceed directly to the ICAN Foundation Level, with exemptions for qualifying subjects.</p>
                <a href="/ican" className="results-info-card__link">Learn about ICAN →</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pass rates */}
      <section className="results-passrates section">
        <div className="container">
          <div className="results-passrates__header">
            <p className="section-label">Performance Data</p>
            <h2 className="section-title">Pass Rates by <span>Stage & Subject</span></h2>
          </div>
          <div className="results-diet-tabs">
            {DIETS.map((d) => (
              <button key={d.id} className={`results-diet-tab ${activeDiet === d.id ? 'results-diet-tab--active' : ''}`} onClick={() => setActiveDiet(d.id)}>
                {d.label}
              </button>
            ))}
          </div>
          <div className="results-level-tabs">
            {LEVELS.map((l) => (
              <button key={l.id} className={`results-level-tab ${activeLevel === l.id ? 'results-level-tab--active' : ''}`} onClick={() => setActiveLevel(l.id)}>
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

      {/* Alumni */}
      <section className="results-alumni section">
        <div className="container">
          <p className="section-label">IOT Student Wins</p>
          <h2 className="section-title">Recent ATS <span>Passes</span></h2>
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
            <p>Ready to join our ATS success stories?</p>
            <a href="/ats" className="results-cta-btn">Browse ATS Courses</a>
          </div>
        </div>
      </section>
    </main>
  );
}
