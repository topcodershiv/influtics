import React from 'react';

const Partners = () => {
  return (
    <section className="partners">
      <div className="container">
        <h2>Trusted Partners</h2>
        <div className="partners-grid">
          {[...Array(4)].map((_, i) => (
            <img key={i} src="https://via.placeholder.com/150x50?text=Partner+{i+1}" alt={`Partner ${i+1}`} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Partners;