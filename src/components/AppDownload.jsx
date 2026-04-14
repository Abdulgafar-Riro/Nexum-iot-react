import React from 'react';
import './AppDownload.css';

export default function AppDownload() {
  return (
    <section className="app-download section">
      <div className="container app-download__inner">
        <div className="app-download__image">
          <img src="/images/ICAN-EXAM-ACCA-EXAM-1024x1024.png" alt="IOT Mobile App" loading="lazy" />
        </div>
        <div className="app-download__content">
          <div className="section-label">Mobile App</div>
          <h2 className="section-title">
            Prepare for your exams easily,{' '}
            <span>anytime and anywhere</span> with just one app.
          </h2>
          <p className="app-download__desc">
            ICAN Online Tutors App is now available on Google Play Store and Apple App Store. Study on the go with full access to all your courses.
          </p>
          <div className="app-download__stores">
            <a
              href="https://linktr.ee/iot_academy"
              target="_blank"
              rel="noreferrer"
              className="app-store-btn app-store-btn--play"
            >
              <svg width="24" height="24" viewBox="0 0 512 512" fill="currentColor">
                <path d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0zm425.2 225.6l-58.9-34.1-65.7 64.5 65.7 64.5 60.1-34.1c17.1-9.8 17.1-34.8-.2-60.8zm-278.2 76.9L47 512c13 6.8 28.4 6 42.3-2.7l278.7-161.1-104-46.7z"/>
              </svg>
              <div>
                <span className="app-store-btn__sub">Get it on</span>
                <span className="app-store-btn__name">Google Play</span>
              </div>
            </a>
            <a
              href="https://linktr.ee/iot_academy"
              target="_blank"
              rel="noreferrer"
              className="app-store-btn app-store-btn--apple"
            >
              <svg width="24" height="24" viewBox="0 0 814 1000" fill="currentColor">
                <path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76 0-103.7 40.8-165.9 40.8s-105-57.8-155.5-127.4C46 389.7 0 279.4 0 174.1 0 78.4 46 14.2 90.6 7.9c19.8-2.6 62.2 0 113.7 0 93.3 0 140.5 38.5 162.3 38.5 18.6 0 66.6-38.5 148.4-38.5 30.8 0 130.3 2.6 204.7 99.7zM616.8 26.8c-21 8.1-62.8 0-104.5 0-86.3 0-131.4 40.6-162.3 52.2-30.2 11.5-39.4 15.8-27.3 15.8s29.2-4.5 58.4-13.4c0 0 49.3-13.4 104.5-13.4s131.4 46.2 131.4 46.2c-5.2 5.2 10.4-39 40-73.8 5.8-6.9 11.5-13.4 15.1-18.6-17.5 0-35.6 2-55.3 4.9V26.8z"/>
              </svg>
              <div>
                <span className="app-store-btn__sub">Download on the</span>
                <span className="app-store-btn__name">App Store</span>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
