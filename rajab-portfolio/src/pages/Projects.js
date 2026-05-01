import React from 'react';
import projects from '../data/projects';
import './Projects.css';

export default function Projects({ navigate }) {
  return (
    <div className="page" style={{ paddingTop: '70px' }}>
      <div className="page-content">
        <p className="section-tag fade-up">What I've built</p>
        <h2 className="page-title fade-up">Projects</h2>

        <div className="projects__grid">
          {projects.map((project, i) => (
            <div
              key={project.id}
              className="project-card fade-up"
              onClick={() => navigate('project-detail', project)}
              role="button"
              tabIndex={0}
              onKeyDown={e => e.key === 'Enter' && navigate('project-detail', project)}
            >
              <div className="project-card__arrow">↗</div>

              <span className="project-card__emoji">{project.emoji}</span>
              <p className="project-card__num">{project.number}</p>
              <h3 className="project-card__name">{project.name}</h3>
              <p className="project-card__desc">{project.shortDesc}</p>

              <div className="project-card__tags">
                {project.tags.map(tag => (
                  <span className="project-card__tag" key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
