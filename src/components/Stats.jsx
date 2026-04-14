import React, { useEffect, useRef, useState } from 'react';
import { stats } from '../data/siteData';
import './Stats.css';

function Counter({ target, suffix, duration = 1500 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const step = Math.ceil(target / (duration / 16));
          let current = 0;
          const timer = setInterval(() => {
            current = Math.min(current + step, target);
            setCount(current);
            if (current >= target) clearInterval(timer);
          }, 16);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration]);

  return (
    <span ref={ref} className="stats__number">
      {count.toLocaleString()}{suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section className="stats">
      <div className="container">
        <div className="stats__header">
          <div className="section-label" style={{ justifyContent: 'center' }}>
            By the numbers
          </div>
          <h2 className="section-title" style={{ color: 'var(--white)', marginTop: 8 }}>Our Impact <span>at a Glance</span></h2>
        </div>
        <div className="stats__grid">
          {stats.map((s) => (
            <div key={s.label} className="stats__card">
              <Counter target={s.value} suffix={s.suffix} />
              <span className="stats__label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
