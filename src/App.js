import React from 'react';
import './App.css'; // Import styles
import Hero from './components/Hero'; // We'll create these
import Services from './components/Services';
import About from './components/About';
import UpcomingLives from './components/UpcomingLives';
import LatestVideos from './components/LatestVideos';
import CTA from './components/CTA';
import Partners from './components/Partners';

function App() {
  return (
    <div className="App">
      {/* Header - Simple logo/nav placeholder */}
      <header className="header">
        <nav className="nav">
          <a href="/" className="logo">Influtics</a>
          <ul className="nav-links">
            <li><a href="#services">Services</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#videos">Videos</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
      </header>

      {/* Main sections */}
      <Hero />
      <Services />
      <About />
      <UpcomingLives />
      <LatestVideos />
      <CTA />
      <Partners />

      {/* Footer - Simple placeholder */}
      <footer className="footer">
        <p>&copy; 2025 Influtics. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;