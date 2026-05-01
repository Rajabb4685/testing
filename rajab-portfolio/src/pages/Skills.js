import React from 'react';
import './Skills.css';

const skillGroups = [
  {
    label: 'Frontend',
    color: 'pink',
    skills: ['HTML', 'CSS', 'JavaScript', 'React'],
  },
  {
    label: 'Backend',
    color: 'pink',
    skills: ['Python', 'Node.js', 'REST APIs'],
  },
  {
    label: 'Tools',
    color: 'pink',
    skills: ['Git', 'GitHub', 'VS Code', 'Figma'],
  },
  {
    label: 'Currently Learning',
    color: 'pink',
    skills: ['TypeScript', 'Next.js', 'Databases'],
  },
  {
    label: 'Soft Skills',
    color: 'pink',
    skills: ['Problem solving', 'Teamwork', 'Communication'],
  },
];

export default function Skills() {
  return (
    <div className="page" style={{ paddingTop: '70px' }}>
      <div className="page-content">
        <p className="section-tag fade-up">What I work with</p>
        <h2 className="page-title fade-up">Skills</h2>

        <div className="skills__grid">
          {skillGroups.map((group, i) => (
            <div className="skill-group fade-up" key={i}>
              <h4 className="skill-group__label">{group.label}</h4>
              <div className="skill-group__tags">
                {group.skills.map(skill => (
                  <span className="skill-tag" key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
