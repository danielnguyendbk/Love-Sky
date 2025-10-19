import React from "react";
import "./StarSky.css";

const StarSky = () => {
  const stars = Array.from({ length: 60 });
  return (
    <div className="stars">
      {stars.map((_, i) => (
        <div
          key={i}
          className="star"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`,
          }}
        ></div>
      ))}
    </div>
  );
};

export default StarSky;
