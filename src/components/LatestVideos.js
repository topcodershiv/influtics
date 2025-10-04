import React from 'react';

const LatestVideos = () => {
  return (
    <section id="videos" className="latest-videos">
      <div className="container">
        <h2>My Latest Premium Videos</h2>
        <div className="videos-grid">
          {/* Placeholder for 4 video cards */}
          {[...Array(4)].map((_, i) => (
            <div key={i} className="video-card">
              <img src="https://via.placeholder.com/250x150?text=Video+{i+1}" alt={`Video ${i+1}`} />
              <h4>Premium Video {i+1}</h4>
            </div>
          ))}
        </div>
        <a href="https://influtics.temptics.com/videos-1.html" className="btn-primary">View All Videos</a>
      </div>
    </section>
  );
};

export default LatestVideos;