import React from 'react';
import './Home.css';

export default function Home({ navigate }) {
  return (
    <section className="home">
      {/* Dreamy background blobs */}
      <div className="home__blob home__blob--1" />
      <div className="home__blob home__blob--2" />
      <div className="home__blob home__blob--3" />

      <div className="home__content">
        <p className="home__greeting">Hello, world</p>

        <h1 className="home__name">
          I'm <em>Rajab</em>
        </h1>

        <p className="home__title">
          Aspiring Developer · Problem Solver · Creator
        </p>

        <p className="home__bio">
          A passionate CS student turning curiosity into code. I love building
          things that live on the internet — clean, thoughtful, and a little
          beautiful.
        </p>

        <button className="btn-primary" onClick={() => navigate('projects')}>
          View my work <span className="home__arrow">→</span>
        </button>
      </div>
    </section>
  );
}
