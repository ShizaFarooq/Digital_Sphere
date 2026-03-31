import React, { useState } from 'react';
import './Services.css';

export default function Services() {
  const [activeService, setActiveService] = useState(null);

  const services = [
    {
      title: 'Web Design & Development',
      description: `We create responsive, SEO-friendly websites tailored to your brand.
        From concept to deployment, we ensure every detail is pixel-perfect and modern.`,
    },
    {
      title: 'Mobile App Development',
      description: `Our team builds fast, scalable, and cross-platform mobile apps for Android and iOS.
        We use the latest tech to deliver great user experiences.`,
    },
    {
      title: 'Search Engine Optimization (SEO)',
      description: `Improve your online visibility and rank higher in search results.
        Our strategies help you gain organic traffic and convert more leads.`,
    },
    {
      title: 'E-Commerce Solutions',
      description: `Launch your online store with secure and scalable e-commerce platforms.
        We provide inventory management, payment gateway integration, and more.`,
    },
    {
      title: 'Digital Marketing',
      description: `Grow your business with effective digital campaigns.
        From social media ads to email marketing, we help you connect with your audience.`,
    },
  ];

  return (
    <div className="services-page">
      <div className="services-header">
        <h1>Our Services</h1>
        <p>Explore the wide range of services we offer to empower your business digitally.</p>
      </div>

      <div className="services-list">
        {services.map((service, index) => (
          <div
            key={index}
            className={`service-card ${activeService === index ? 'active' : ''}`}
            onClick={() => setActiveService(index)}
          >
            <h3>{service.title}</h3>
            {activeService === index && <p>{service.description}</p>}
          </div>
        ))}
      </div>

      <div className="services-footer">
        <p>Need a custom service or want to collaborate? Contact us and let's build something amazing together.</p>
      </div>
    </div>
  );
}
