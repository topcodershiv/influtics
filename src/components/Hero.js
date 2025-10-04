import React from 'react';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <img src="https://via.placeholder.com/200x200?text=Profile+Image" alt="Linda Susan" className="profile-img" />
        <h1>I'm Linda Susan Beauty & Lifestyle Influencer.</h1>
        <div className="followers">
          <span>74K Followers</span>
          <button className="like-btn">❤️ Bryan has liked</button>
        </div>
      </div>
    </section>
  );
};

export default Hero;