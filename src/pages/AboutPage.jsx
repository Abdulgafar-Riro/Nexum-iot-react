import React from 'react';
import './AboutPage.css';

const whyItems = [
  {
    icon: '👨‍🏫',
    title: 'Best Lecturers',
    desc: 'Our tutors are highly qualified professionals with years of teaching and industry experience.',
  },
  {
    icon: '📚',
    title: 'Resourceful Materials',
    desc: 'Access comprehensive study packs, pathfinders, lesson notes and past questions.',
  },
  {
    icon: '💰',
    title: 'Low Tuition Fee',
    desc: 'We offer high-quality education at very affordable prices so no one is left behind.',
  },
  {
    icon: '🤝',
    title: 'Mentorship',
    desc: 'We mentor students throughout their learning journey — from registration to results.',
  },
  {
    icon: '📄',
    title: 'Free CV Review',
    desc: 'Get your CV reviewed for free by our career experts to help you land your dream job.',
  },
  {
    icon: '🕒',
    title: 'Flexible Study Time',
    desc: 'Learn at your own pace. All video lectures are available 24/7 on any device.',
  },
];

const methods = [
  {
    icon: '🎥',
    title: 'Video Lectures',
    desc: 'Pre-recorded HD video lectures covering every topic on the syllabus, accessible on any device — phone, tablet or laptop.',
  },
  {
    icon: '🎙️',
    title: 'Audio Lectures',
    desc: 'Download audio versions of lectures and study on the go — perfect for commuters and multitaskers.',
  },
  {
    icon: '💬',
    title: 'Group Chat Lectures',
    desc: 'Join dedicated WhatsApp groups and Microsoft Teams live sessions where tutors interact directly with students.',
  },
];

export default function AboutPage() {
  return (
    <main className="about-page">
      {/* Hero */}
      <section className="about-hero">
        <div className="container">
          <p className="section-label">About Us</p>
          <h1>Who is ICAN Online Tutors?</h1>
          <p className="about-hero__desc">
            We are an online tuition provider for professional accounting and finance students
            (eg. ICAN, ACCA, CISA, etc.). We leverage cutting-edge technology to deliver tutorial
            classes to students. We do not stop at that — we continue to mentor and give students
            tips on how to pass their exams and how to succeed in their careers. We also help
            existing professionals develop the required skills in their careers and workplaces.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="about-mission section">
        <div className="container about-mission__grid">
          <div className="about-mission__card">
            <div className="about-mission__icon">🎯</div>
            <h2>Our Mission</h2>
            <p>
              To provide accessible, affordable and high-quality professional accounting education
              that empowers students and working professionals to pass their exams and advance their
              careers across Africa and beyond.
            </p>
          </div>
          <div className="about-mission__card about-mission__card--green">
            <div className="about-mission__icon">🌍</div>
            <h2>Our Vision</h2>
            <p>
              To become the leading online tuition platform for professional accounting and finance
              qualifications in Africa, producing world-class chartered accountants who transform
              businesses and economies.
            </p>
          </div>
        </div>
      </section>

      {/* Lecture Methods */}
      <section className="about-methods section">
        <div className="container">
          <p className="section-label">How We Teach</p>
          <h2 className="section-title">Our Methods</h2>
          <div className="about-methods__grid">
            {methods.map((m) => (
              <div key={m.title} className="about-methods__card">
                <div className="about-methods__icon">{m.icon}</div>
                <h3>{m.title}</h3>
                <p>{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Study With Us */}
      <section className="about-why section">
        <div className="container">
          <p className="section-label">Our Advantages</p>
          <h2 className="section-title">Why Study With <span>Us?</span></h2>
          <div className="about-why__grid">
            {whyItems.map((item) => (
              <div key={item.title} className="about-why__card">
                <div className="about-why__icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta">
        <div className="container about-cta__inner">
          <div>
            <h2>Join Our Community!</h2>
            <p>Explore with ICAN Online Tutors — Become a member of the IOT family today.</p>
          </div>
          <a
            href="https://icanonlinetutors.com/app/signup"
            className="btn btn-primary"
            target="_blank"
            rel="noreferrer"
          >
            Get Started Free →
          </a>
        </div>
      </section>
    </main>
  );
}
