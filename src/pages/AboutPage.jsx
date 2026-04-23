import React from 'react';
import './AboutPage.css';

const whyItems = [
  {
    title: 'Best Lecturers',
    desc: 'You will gain direct access to the best Accounting and Finance lecturers in the country as they prepare you for your professional examinations.',
  },
  {
    title: 'Resourceful Materials',
    desc: 'While we give world-class lectures on our platforms, you will also gain access to multiple and resourceful materials.',
  },
  {
    title: 'Low Tuition Fee',
    desc: 'We ensure every one of our students has access to our program by charging just a token. We are affordable and flexible.',
  },
  {
    title: 'Mentorship',
    desc: 'Every student gets to enjoy mentorship benefits throughout the study period. This is aimed at grooming them into professional, confident, and reliable Accountants.',
  },
  {
    title: 'Free CV Review',
    desc: 'In a bid to prepare you for greater career advancement, we offer a CV review for Zero Naira.',
  },
  {
    title: 'Flexible Study Time',
    desc: "Considering the caliber of students we enroll, we ensure the study time is flexible enough so it doesn't interfere with their daily activities.",
  },
];

export default function AboutPage() {
  return (
    <main className="about-page">

      {/* ── HERO ── */}
      <section className="about-hero">
        <div className="container">
          <h1>Who is ICAN Online Tutors?</h1>
          <p>
            We are set to be the #1 online tuition provider to professional accounting and finance
            students through the use of innovation and technology.
          </p>
          <p>
            We are an online tuition provider for professional accounting and finance students (eg.
            ICAN, ACCA, CISA, etc.). We leverage cutting-edge technology to deliver tutorial classes
            to students. We do not stop at that, we continue to mentor and give students tips on how
            to pass their exams and how to succeed in their careers.
          </p>
          <div className="about-hero__img-wrap">
            <img
              src="/images/Rectangle-475-min.webp"
              alt="Students learning online with ICAN Online Tutors"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* ── MISSION & VISION ── */}
      <section className="about-mv">
        <div className="container about-mv__grid">
          <div className="about-mv__card">
            <h2>Our Mission</h2>
            <p>
              Our mission is to continually provide tutorials to Accountancy students using
              technological advancements and innovation.
            </p>
          </div>
          <div className="about-mv__card about-mv__card--green">
            <h2>Vision</h2>
            <p>
              Our Vision is to be the leading providers of tutorials to professional Accountancy
              students.
            </p>
          </div>
        </div>
      </section>

      {/* ── VIDEO LECTURES ── */}
      <section className="about-methods">
        <div className="container about-methods__grid">
          <div className="about-methods__img">
            <img
              src="/images/Rectangle-542-min.webp"
              alt="Video lecture session"
              loading="lazy"
            />
          </div>
          <div className="about-methods__text">
            <h2>Lecture Methods</h2>
            <p>
              We provide intensive lecturing through three methods: Video Lectures, Audio Lectures,
              and Group Chat Lectures. This enables our students to get the very best out of every
              lecture.
            </p>
            <h3>Our Methods</h3>
            <ul>
              <li>
                We are committed to ensuring that our students pass at the first attempt, hence, we
                have gone further by providing various video lectures to ensure that they pass their
                exams easily.
              </li>
              <li>
                Findings show that students remember 80% of video lectures, hence, making it the
                most effective of the three methods we use. Our video lectures consist of seasoned
                experienced lecturers and this gives us an edge over other tutorial lectures.
              </li>
              <li>
                The videos we use are of High quality and High-Definition. We upgrade and add to
                our resources on a regular basis.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* ── AUDIO & GROUP CHAT ── */}
      <section className="about-audio">
        <div className="container about-audio__grid">
          <div className="about-audio__img">
            <img
              src="/images/Rectangle-543-min-768x815.webp"
              alt="Audio and group study sessions"
              loading="lazy"
            />
          </div>
          <div className="about-audio__text">
            <h2>Audio Lectures</h2>
            <p>
              We make use of different high-quality audio lectures to deliver lectures to students.
              This is another effective method of studying as students are able to study on the go.
              Research shows that students are more likely to remember what they hear time over time
              than what they read.
            </p>
            <h3>Group Chat Lectures</h3>
            <p>
              We group students based on their courses and put a lecturer and mentor in the group.
              Group study has been researched as an effective way of learning and has been proven
              that students that engage in group discussion are more likely to pass their exams.
            </p>
            <p>
              Fortnightly, the lecturer holds lectures with the students and they also engage
              students with a lot of group activities to help the students pass their exams. Our
              dedicated mentors do everything within their reach to help students pass their exams.
            </p>
            <p>
              This includes guiding students on how to study, giving them tips on what to read,
              explaining how to answer examination questions, sharing details on how to maintain
              healthy lifestyles while they prepare for their examinations, etc.
            </p>
            <p>
              Students also have the opportunity to network in these groups. A trial with us would
              clear your doubt.
            </p>
          </div>
        </div>
      </section>

      {/* ── WHY STUDY WITH US ── */}
      <section className="about-why">
        <div className="container">
          <div className="about-why__heading">
            <span className="about-why__badge">Why Study With Us?</span>
          </div>
          <div className="about-why__grid">
            {whyItems.map((item) => (
              <div key={item.title} className="about-why__card">
                <div className="about-why__dot" aria-hidden="true" />
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── JOIN COMMUNITY CTA ── */}
      <section className="about-cta">
        <div className="container">
          <h2>Join Our Community!</h2>
          <div className="about-cta__grid">
            <div className="about-cta__card">
              <img
                src="/images/Illustration_Heart_200x200-Color-1-min.webp"
                alt="Explore IOT"
                loading="lazy"
              />
              <h3>Explore with ICAN Online Tutors</h3>
              <p>Prepare for your Next Job and Certification</p>
              <a
                href="https://icanonlinetutors.com/app/courses"
                className="btn btn-primary"
                target="_blank"
                rel="noreferrer"
              >
                Find Courses
              </a>
            </div>
            <div className="about-cta__card">
              <img
                src="/images/Illustration_Puzzle_200x200-Color-1-min.webp"
                alt="Become IOT Member"
                loading="lazy"
              />
              <h3>Become Member of IOT</h3>
              <p>Sign up and Enroll our Free Courses</p>
              <a
                href="https://icanonlinetutors.com/app/user/my-course"
                className="btn btn-primary"
                target="_blank"
                rel="noreferrer"
              >
                Sign Up
              </a>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
