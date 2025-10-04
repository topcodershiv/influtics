import React from 'react';

const serviceData = [  // Array for repeated cards (reusable)
  {
    title: 'Strategy Development',
    desc: 'consectetur adipiscing elit. Donec non mattis nulla, in ultrices diam. Curabitur nec pharetra nunc. Nunc nec pellentesque nisl. Ut non mauris bibendum nunc pharetra laoreet sed eget mauris. Donec eget fermentum libero, ac aliquet lectus.',
    bullets: [
      'Unlimited influencer search',
      'Unlimited direct messages with freelancer.',
      'Unlimited requests for with celebrities.',
      'Unlimited project tracking',
      'Unlimited Campaign monitoring.',
      'Goal Setting Begin by clearly defining'
    ]
  }
]; // Repeated 5 times in original – loop for efficiency

const Services = () => {
  return (
    <section id="services" className="services">
      <div className="container">
        <h2>What Will I Give You?</h2>
        <div className="services-grid">
          {[...Array(5)].map((_, index) => (  // Render 5 identical cards
            <div key={index} className="service-card">
              <img src="https://via.placeholder.com/300x200?text=Service+Image" alt="Service" className="service-img" />
              <h3>{serviceData[0].title}</h3>
              <p>{serviceData[0].desc}</p>
              <ul>
                {serviceData[0].bullets.map((bullet, i) => (
                  <li key={i}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <button className="btn-primary">View All Services</button>
      </div>
    </section>
  );
};

export default Services;