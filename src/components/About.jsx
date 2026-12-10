import React, { useEffect, useRef, useState } from 'react';
import { Award, Users, Star } from 'lucide-react';

const STATS = [
  { id: 'experience', target: 20, suffix: '+', label: 'Years of Experience', icon: Award },
  { id: 'families', target: 500, suffix: '+', label: 'Happy Retail Families', icon: Users },
  { id: 'fabrics', target: 100, suffix: '%', label: 'Premium Fabrics', icon: Star },
];

export default function About() {
  const statsRef = useRef(null);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [counts, setCounts] = useState(() => STATS.map(() => 0));

  useEffect(() => {
    const node = statsRef.current;
    if (!node) return;

    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      setHasAnimated(true);
      setCounts(STATS.map((s) => s.target));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasAnimated(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasAnimated) return;

    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const duration = 1200;
    const startTime = performance.now();
    let frameId;

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCounts(STATS.map((stat) => Math.round(stat.target * eased)));

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [hasAnimated]);

  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-title-wrapper">
          <span className="section-subtitle">Since 2005</span>
          <h2 className="section-title">Our Story</h2>
        </div>
        
        <div className="about-box">
          <p>
            With <strong>over 20 years of journey</strong>, <strong>R.R Kids</strong> has been the trusted name for quality children's clothing in Ulhasnagar. With a commitment to excellence, we have served our customers with love and dedication, backed by the best service from each of our staff members. 
          </p>
          <p>
            At R.R Kids, we seamlessly blend traditional values with contemporary styles to bring you the best in children's fashion. We are proud to be recognized as one of the <strong>best Wholesalers in Town</strong>, supplying clothing that is stylish, comfy, and long-lasting.
          </p>

          <div className="stats-grid" ref={statsRef}>
            {STATS.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.id}
                  className={`stat-card ${hasAnimated ? 'is-visible' : ''}`}
                  style={{ transitionDelay: `${index * 130}ms` }}
                >
                  <div className="stat-icon">
                    <Icon size={22} />
                  </div>
                  <span className="stat-number">
                    {counts[index]}{stat.suffix}
                  </span>
                  <span className="stat-label">{stat.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
