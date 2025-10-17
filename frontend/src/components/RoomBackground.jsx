import React from 'react';
import './RoomBackground.css';

const RoomBackground = () => {
  return (
    <div className="room-background">
      {/* Corner shadows for 3D depth */}
      <div className="corner-shadow corner-top-left"></div>
      <div className="corner-shadow corner-top-right"></div>
      <div className="corner-shadow corner-bottom-left"></div>
      <div className="corner-shadow corner-bottom-right"></div>
      
      {/* Wall texture overlay */}
      <div className="wall-texture"></div>
      
      {/* Secondary fairy light strand */}
      <div className="fairy-lights-secondary">
        <div className="fairy-light" style={{ left: '5%', top: '80px', animationDelay: '0s' }}></div>
        <div className="fairy-light" style={{ left: '12%', top: '95px', animationDelay: '0.3s' }}></div>
        <div className="fairy-light" style={{ left: '19%', top: '75px', animationDelay: '0.6s' }}></div>
        <div className="fairy-light" style={{ left: '27%', top: '100px', animationDelay: '0.2s' }}></div>
        <div className="fairy-light" style={{ left: '35%', top: '80px', animationDelay: '0.8s' }}></div>
        <div className="fairy-light" style={{ left: '43%', top: '90px', animationDelay: '0.5s' }}></div>
        <div className="fairy-light" style={{ left: '51%', top: '75px', animationDelay: '0.4s' }}></div>
        <div className="fairy-light" style={{ left: '59%', top: '95px', animationDelay: '0.7s' }}></div>
        <div className="fairy-light" style={{ left: '67%', top: '85px', animationDelay: '0.1s' }}></div>
        <div className="fairy-light" style={{ left: '75%', top: '100px', animationDelay: '0.9s' }}></div>
        <div className="fairy-light" style={{ left: '83%', top: '80px', animationDelay: '0.35s' }}></div>
        <div className="fairy-light" style={{ left: '91%', top: '90px', animationDelay: '0.65s' }}></div>
      </div>
    </div>
  );
};

export default RoomBackground;
