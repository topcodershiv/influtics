import React from 'react';

const livesData = [
  {
    platform: 'Facebook Live',
    img: 'https://via.placeholder.com/300x200?text=Smiley+Woman',
    date: '25 Jun, 2024',
    btn: 'Book Now'
  },
  {
    platform: 'Youtube Live',
    img: 'https://via.placeholder.com/300x200?text=Youtube+Live',
    date: '25 Jun, 2024',
    btn: 'Book Now'
  }
];

const UpcomingLives = () => {
  return (
    <section className="upcoming-lives">
      <div className="container">
        <h2>My Upcoming Lives</h2>
        <div className="lives-grid">
          {livesData.map((live, index) => (
            <div key={index} className="live-card">
              <a href="#" className="platform-link">{live.platform}</a>
              <img src={live.img} alt={live.platform} />
              <p>{live.date}</p>
              <a href="https://influtics.temptics.com/checkout.html" className="btn-primary">{live.btn}</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UpcomingLives;