import React from 'react';
import './Experience.css';

const experiences = [
  {
    date: '2023 – Present',
    title: 'CS Student',
    org: 'University',
    desc: 'Studying computer science with a focus on software development. Building projects, learning algorithms, and figuring out what I love most about tech.',
  },
  {
    date: '2024',
    title: 'Personal Projects',
    org: 'Self-directed',
    desc: 'Started building web apps independently — experimenting with React, exploring backend concepts, and shipping things I'm proud of.',
  },
  {
    date: '2024',
    title: 'GitHub Portfolio',
    org: 'Open Source',
    desc: 'Created an open source presence. Sharing code, contributing to projects, and building in public.',
  },
];

export default function Experience() {
  return (
    <div className="page" style={{ paddingTop: '70px' }}>
      <div className="page-content">
        <p className="section-tag fade-up">My journey</p>
        <h2 className="page-title fade-up">Experience</h2>

        <div className="timeline">
          {experiences.map((item, i) => (
            <div className="timeline__item fade-up" key={i}>
              <p className="timeline__date">{item.date}</p>
              <h3 className="timeline__title">{item.title}</h3>
              <p className="timeline__org">{item.org}</p>
              <p className="timeline__desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
