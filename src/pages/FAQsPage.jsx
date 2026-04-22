import React, { useState } from 'react';
import './FAQsPage.css';

const faqs = [
  {
    q: 'What is ICAN?',
    a: 'The Institute of chartered accountants of Nigeria (ICAN) is one of the most respected professional bodies in Nigeria with a qualifying certificate that is highly respected.',
  },
  {
    q: 'What is the minimum requirement?',
    a: 'Every graduate is qualified to take the ICAN examinations regardless of class of degree.',
  },
  {
    q: 'How many levels are involved?',
    a: 'With effect from November 2014, the qualifying professional examination of the Institute under the new syllabus consists of the following three levels: Foundation, Skills and Professional.',
  },
  {
    q: 'How Does It Work?',
    a: 'ICAN Online Tutors uses a combination of video lectures and live online classes to prepare students for exams. You can watch the video lectures covering all topics areas at your pace while the live online classes are held on weekends. All classes are recorded and the recordings will be available if you miss any class. In addition, you will get access to our detailed lesson notes. If you have any questions, you can ask during the zoom classes or in the WhatsApp groups.',
  },
  {
    q: 'Is there a discussion forum?',
    a: 'Yes, there is a WhatsApp group that serves as a discussion forum for students and tutors. Also, important information are passed in the group.',
  },
  {
    q: 'What study materials do I get?',
    a: 'Soft copies of ICAN study pack, IOT lesson notes, ICAN pathfinder, etc.',
  },
  {
    q: 'When Do Classes Hold?',
    a: 'Saturdays and Sundays 8am to 6pm.',
  },
  {
    q: 'Is it a CD or flash drive?',
    a: "No, it's an app and can be used on mobile phone, laptop, desktop, and tablets.",
  },
  {
    q: 'Do I need data to watch the videos?',
    a: 'No, you can download the videos and watch without incurring data.',
  },
  {
    q: 'If I have any technical issues, who can I talk to?',
    a: 'You can chat with admin on 09056167080.',
  },
  {
    q: 'How long would I have access to the videos and materials?',
    a: 'Our platform gives you access to the video lectures, live Online classes, and study materials till the end of the diet you enrolled in.',
  },
];

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`faq-item${open ? ' faq-item--open' : ''}`}>
      <button
        className="faq-item__question"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        <span>{q}</span>
        <span className="faq-item__chevron">{open ? '−' : '+'}</span>
      </button>
      {open && <div className="faq-item__answer"><p>{a}</p></div>}
    </div>
  );
}

export default function FAQsPage() {
  return (
    <main className="faqs-page">

      {/* ── HERO ── */}
      <section className="faqs-hero">
        <div className="container">
          <h1>Frequently Asked Questions</h1>
        </div>
      </section>

      {/* ── FAQ LIST ── */}
      <section className="faqs-list section">
        <div className="container faqs-list__inner">
          {faqs.map((faq) => (
            <FAQItem key={faq.q} q={faq.q} a={faq.a} />
          ))}
        </div>
      </section>

    </main>
  );
}
