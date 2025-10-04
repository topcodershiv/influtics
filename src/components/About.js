import React from 'react';

const About = () => {
  const bullets = [
    'Non mattis nulla, in ultrices diam',
    'Web design done Delightful Visualization',
    'Alienum phaedrum torquatos nec eu, vis detraxit periculis',
    'Software Makes Your Profit Double if You Scale Properly.'
  ];

  return (
    <section id="about" className="about">
      <div className="container">
        <img src="https://via.placeholder.com/400x300?text=Intro+Image" alt="Intro" className="intro-img" />
        <div className="about-content">
          <h2>I'm a Social Media influencer & digital content creator</h2>
          <p>consectetur adipiscing elit. Donec non mattis nulla, in ultrices diam. Curabitur nec pharetra nunc. Nunc nec pellentesque nisl. Ut non mauris bibendum nunc pharetra laoreet sed eget mauris. Donec eget fermentum libero, ac aliquet lectus.</p>
          <ul>
            {bullets.map((bullet, i) => <li key={i}>{bullet}</li>)}
          </ul>
          <a href="https://influtics.temptics.com/contact.html" className="btn-primary">Contact Me</a>
        </div>
      </div>
    </section>
  );
};

export default About;
