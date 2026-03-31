import React, { useEffect } from 'react';
import './About.css';

export default function About() {
  useEffect(() => {
    console.log('About page loaded');
  }, []);

  return (
    <div className="about-page">
      <header className="about-hero">
        <h1>About Us</h1>
        <p>Learn who we are, what we do, and why we do it.</p>
      </header>

      <section className="about-section">
        <h2>Our Mission</h2>
        <p>
          We aim to empower businesses and individuals by delivering world-class digital solutions. Our mission is to simplify complex problems through clean code, innovative design, and user-focused development.
        </p>
      </section>

      <section className="about-section">
        <h2>What We Believe</h2>
        <p>
          Technology should enhance lives — not complicate them. We value clarity, creativity, and commitment in every project we take on.
        </p>
      </section>

      <section className="about-section">
        <h2>Our Team</h2>
        <p>
          We’re a group of passionate developers, designers, and digital strategists. From diverse backgrounds, we come together to build meaningful products that drive results.
        </p>
      </section>

      <section className="about-section">
        <h2>Our Journey</h2>
        <p>
          Starting as a small freelance team, we’ve grown into a digital powerhouse trusted by clients around the world. We continuously evolve with technology, but our core values remain the same: honesty, quality, and innovation.
        </p>
      </section>

      <footer className="about-footer">
        <p>Want to know more or work with us? Feel free to reach out via the Contact page!</p>
      </footer>
    </div>
  );
}
