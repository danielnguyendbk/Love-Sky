import React from "react";
import firework1 from "../assets/firework1.png";
import firework2 from "../assets/firework2.png";
import "./FireWorks.css";

const FireWorks = () => {
  return (
    <>
      <img src={firework1} alt="fw" className="fw fw1" />
      <img src={firework2} alt="fw" className="fw fw2" />
      <img src={firework1} alt="fw" className="fw fw3" />
    </>
  );
};

export default FireWorks;
