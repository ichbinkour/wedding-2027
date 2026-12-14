import React from 'react';

import photoFrame from '../../photo_frame_Beth_val.png';

import './Hero.css';

const Hero = ({ title = "Bethany & Valentin" }) => {
  return (
    <div className="hero py-2">
      <h1 className="save-the-date-title">{title}</h1>
      <div className="hero-photo-container">
        <img src={photoFrame} alt="Bethany and Valentin" className="hero-photo" />
        <div className="hero-info-container">
          <p className="hero-date">04.09.2027</p>
        </div>
      </div>
    </div>
  );
};

export default Hero;
