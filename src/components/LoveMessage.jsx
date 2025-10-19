// LoveMessageCelebration.js
import React, { useEffect, useRef } from "react";
import ReactDOM from "react-dom";
import "./LoveMessage.css";
import loveLetter from "../assets/loveLetter.png";
import sound from "../assets/thirdSound.mp3";

const LoveMessage = ({ onClose, onOpen }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    // Tắt nhạc nền LoveSky khi mở overlay
    if (onOpen) onOpen();

    const audio = new Audio(sound);
    audio.volume = 0.7;
    audio.play().catch(() => {});

    // Firework animation
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];

    const createParticle = () => {
      particles.push({
        x: Math.random() * canvas.width,
        y: canvas.height,
        vx: (Math.random() - 0.5) * 4,
        vy: -Math.random() * 8 - 2,
        color: `hsl(${Math.random() * 360}, 100%, 70%)`,
        size: Math.random() * 3 + 2,
        life: 100,
      });
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (particles.length < 200 && Math.random() < 0.3) createParticle();

      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 1;
        ctx.globalAlpha = p.life / 100;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        if (p.life <= 0) particles.splice(i, 1);
      });

      requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    return () => {
      audio.pause();
      audio.currentTime = 0;
      window.removeEventListener("resize", handleResize);
    };
  }, [onOpen]);

  return ReactDOM.createPortal(
    <div className="celebration-overlay" onClick={onClose}>
      <canvas ref={canvasRef} className="celebration-canvas" />
      <div className="celebration-container" onClick={(e) => e.stopPropagation()}>
        <img src={loveLetter} alt="Love Letter" className="celebration-img" />
         <p className="love-card-text">
          My Dearest Giay,
          From the moment our paths crossed, my life has been filled with
          unparalleled joy and love.Wish you all the happiness. 
  </p>
      </div>
    </div>,
    document.body
  );
};

export default LoveMessage;
