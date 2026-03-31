
import React, { useState, useEffect, useRef } from 'react';
import './Home.css';

export default function Home() {
  const [count, setCount] = useState(0);
  const [darkMode, setDarkMode] = useState(false);
  const [welcomeMessage, setWelcomeMessage] = useState('Welcome to Our Website!');
  const topRef = useRef();

  useEffect(() => {
    const timer = setTimeout(() => setWelcomeMessage(''), 4000);
    return () => clearTimeout(timer);
  }, []);

  const scrollToTop = () => {
    topRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div ref={topRef} className={`homepage ${darkMode ? 'dark' : ''}`}>
      {welcomeMessage && <div className="notification">{welcomeMessage}</div>}

      <header className="hero">
        <h1>Explore Our Digital World</h1>
        <p>Delivering smart solutions for modern businesses</p>
        <button onClick={() => setDarkMode(!darkMode)}>
          Toggle {darkMode ? 'Light' : 'Dark'} Mode
        </button>
      </header>

      <section className="content">
        <h2>Why Choose Us?</h2>
        <p>
          Our platform provides powerful tools to help you grow, manage, and
          scale your business with ease. We believe in combining innovation,
          creativity, and technology to deliver outstanding results.
        </p>
        <button onClick={() => setCount((prev) => prev + 1)}>Click Count: {count}</button>
      </section>

      <section className="features">
        <h2>Core Features</h2>
        <ul>
          <li>⚡ Fast and Responsive</li>
          <li>🔐 Secure by Design</li>
          <li>🎯 Goal-Oriented Solutions</li>
          <li>🌍 Global Reach</li>
        </ul>
      </section>

      <footer className="footer">
        <p>Made with ❤️ by Our Dev Team</p>
        <button onClick={scrollToTop}>Back to Top</button>
      </footer>
    </div>
  );
}
