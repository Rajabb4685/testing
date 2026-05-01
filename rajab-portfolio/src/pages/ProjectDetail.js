import React from 'react';
import './ProjectDetail.css';

export default function ProjectDetail({ project, navigate }) {
  if (!project) {
    navigate('projects');
    return null;
  }

  return (
    <div className="page" style={{ paddingTop: '70px' }}>
      <div className="project-detail">
        <button className="project-detail__back" onClick={() => navigate('projects')}>
          ← Back to projects
        </button>

        <span className="project-detail__emoji">{project.emoji}</span>
        <h2 className="project-detail__title">{project.name}</h2>
        <p className="project-detail__sub">
          {project.tags.join(' · ')} · 2024
        </p>

        <div className="project-detail__body">
          {project.fullDesc.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>

        <div className="project-detail__links">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="link-btn link-btn--dark"
          >
            View on GitHub →
          </a>
          {project.live && project.live !== '#' && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="link-btn link-btn--outline"
            >
              Live Demo ↗
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
