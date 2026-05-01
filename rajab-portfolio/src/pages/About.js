import React from 'react';
import './About.css';

export default function About() {
  return (
    <div className="page" style={{ paddingTop: '70px' }}>
      <div className="page-content">
        <p className="section-tag fade-up">Get to know me</p>
        <h2 className="page-title fade-up">About <em>me</em></h2>

        <div className="about__grid">
          <div className="about__text fade-up">
            <p>
              Hey! I'm Rajab — a computer science student with a deep love for
              building things on the web. I'm drawn to the intersection of clean
              code and beautiful design, and I believe great software should feel
              as good as it works.
            </p>
            <p>
              When I'm not coding, you'll find me exploring new technologies,
              working on side projects, or binge-watching design videos. I'm
              always curious and always learning.
            </p>
            <p>
              I'm looking to grow as a developer — whether that's frontend,
              backend, or somewhere in between. Let's build something together.
            </p>
          </div>

          <div className="about__aside fade-up">
            {[
              { label: 'Currently',   value: 'CS Student · Aspiring Developer' },
              { label: 'Based in',    value: 'Earth 🌍' },
              { label: 'Interests',   value: 'Web dev, UI/UX, open source, coffee ☕' },
              { label: 'Open to',     value: 'Internships, collaborations, cool projects' },
            ].map(item => (
              <div className="info-card" key={item.label}>
                <h4>{item.label}</h4>
                <p>{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
