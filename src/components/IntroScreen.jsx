import React, { useRef, useState } from "react";
import "../App.css";
import "./IntroScreen.css";
import bg from "../assets/bg.png";
import plane from "../assets/plane.png";
import firework1 from "../assets/firework1.png";
import firework2 from "../assets/firework2.png";
import introMusic from "../assets/firstSound.mp3";
import balloons from "../assets/balloons.png";

const IntroScreen = ({ onNext }) => {
  const audioRef = useRef(null);
  const [musicStarted, setMusicStarted] = useState(false);

  const handlePlayMusic = () => {
    const audio = audioRef.current;
    if (audio && !musicStarted) {
      audio.volume = 0.5;
      audio.play().then(() => setMusicStarted(true)).catch(() => {});
    }
  };

  const handleNext = () => {
    handlePlayMusic(); // đảm bảo nhạc phát trước khi sang trang
    onNext();
  };

  return (
    <div
      className="intro-container"
      style={{ backgroundImage: `url(${bg})` }}
      onClick={!musicStarted ? handlePlayMusic : undefined}
    >
      <audio ref={audioRef} src={introMusic} loop />

      {/* Các hình động */}
      <img src={balloons} alt="balloon" className="balloon b1" />
      <img src={balloons} alt="balloon" className="balloon b2" />
      <img src={firework1} alt="fw" className="firework f1" />
      <img src={firework2} alt="fw" className="firework f2" />
       <img src={firework1} alt="fw" className="firework f3" />
      <img src={firework2} alt="fw" className="firework f4" />
      <img src={plane} alt="plane" className="plane plane1" />
      <img src={plane} alt="plane" className="plane plane2" />

      {/* Nút phát nhạc */}
      {!musicStarted && (
        <button className="music-button" onClick={handlePlayMusic}>
          🎶 Play Music
        </button>
      )}

      {/* Nút sang trang */}
      <button className="love-button" onClick={handleNext}>
        <span>Touch My Heart</span>
    </button>


    </div>
  );
};

export default IntroScreen;
