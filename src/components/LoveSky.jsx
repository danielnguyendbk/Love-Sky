import React, { useEffect, useRef, useState } from "react";
import nightSky from "../assets/nightSky.png";
import firework1 from "../assets/firework1.png";
import firework2 from "../assets/firework2.png";
import StarSky from "./StarSky";
import music from "../assets/secondSound.mp3";
import letterIcon from "../assets/letterIcon.png";
import LoveMessage from "./LoveMessage";
import "./LoveSky.css";

const LoveSky = () => {
  const canvasRef = useRef(null);
  const audioRef = useRef(null);
  const [showMessage, setShowMessage] = useState(false);
  const [showLetterBtn, setShowLetterBtn] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const audio = audioRef.current;
    audio.volume = 0.6;
    audio.play().catch(() => {});

    const text = "Quoc Thai Loves Thuy Giay";
    const fontSize = 90;

    // Load firework images
    const fw1 = new Image();
    fw1.src = firework1;
    const fw2 = new Image();
    fw2.src = firework2;

    // Offscreen canvas lấy điểm chữ
    const offCanvas = document.createElement("canvas");
    offCanvas.width = canvas.width;
    offCanvas.height = canvas.height;
    const offCtx = offCanvas.getContext("2d");
    offCtx.font = `bold ${fontSize}px 'Brush Script MT', cursive`;
    offCtx.textAlign = "center";
    offCtx.textBaseline = "middle";
    offCtx.fillStyle = "#fff";
    offCtx.fillText(text, canvas.width / 2, canvas.height / 2);
    const imageData = offCtx.getImageData(0, 0, canvas.width, canvas.height).data;

    // Lấy các điểm chữ
    const points = [];
    for (let y = 0; y < canvas.height; y += 6) {
      for (let x = 0; x < canvas.width; x += 6) {
        const idx = (y * canvas.width + x) * 4 + 3; // alpha
        if (imageData[idx] > 128) points.push({ x, y });
      }
    }

    // Tạo particles
    const particles = points.map((p) => ({
      x: Math.random() * canvas.width,
      y: Math.random() * -canvas.height,
      targetX: p.x,
      targetY: p.y,
      vx: 0,
      vy: 0,
      alpha: 0,
      size: Math.random() * 2 + 1,
      trail: [],
    }));

    const totalDuration = 3000; // 5 giây
    const startTime = Date.now();

    // Animate particles
    const animate = () => {
      const now = Date.now();
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / totalDuration, 1); // 0 → 1

      // Xóa canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Particle bay về chữ
      particles.forEach((p) => {
        const dx = p.targetX - p.x;
        const dy = p.targetY - p.y;
        // Tốc độ dựa theo progress
        p.vx += dx * 0.05 * progress;
        p.vy += dy * 0.05 * progress;
        p.vx *= 0.85;
        p.vy *= 0.85;
        p.x += p.vx;
        p.y += p.vy;

        // Trail
        p.trail.push({ x: p.x, y: p.y });
        if (p.trail.length > 5) p.trail.shift();

        // Vẽ trail
        p.trail.forEach((t, i) => {
          ctx.globalAlpha = ((i + 1) / p.trail.length) * 1;
          ctx.fillStyle = "rgba(255,182,193,1)";
          ctx.beginPath();
          ctx.arc(t.x, t.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        });
      });

      ctx.globalAlpha = 1;

      // Firework
      const rand = Math.random();
      if (rand < 0.01) ctx.drawImage(fw1, Math.random() * canvas.width, Math.random() * canvas.height / 2, 100, 100);
      if (rand > 0.99) ctx.drawImage(fw2, Math.random() * canvas.width, Math.random() * canvas.height / 2, 120, 120);

      // Khi vẽ xong 5s → hiện nút hộp thư
      if (progress >= 1 && !showLetterBtn) {
        setShowLetterBtn(true);
      }

      requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [showLetterBtn]);

  return (
    <div
      style={{
        position: "relative",
        width: "100vw",
        height: "100vh",
        overflow: "hidden",
        backgroundImage: `url(${nightSky})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <audio ref={audioRef} src={music} loop />
      <StarSky />
      <canvas
        ref={canvasRef}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          zIndex: 5,
        }}
      />

      {/* Nút hộp thư */}
      {showLetterBtn && !showMessage && (
        <div
          style={{
            position: "absolute",
            top: "60%",
            left: "50%",
            transform: "translateX(-50%)",
            cursor: "pointer",
            zIndex: 10,
          }}
          onClick={() => setShowMessage(true)}
        >
          <img src={letterIcon} alt="Love Letter" style={{ width: "150px", height: "150px" }} />
        </div>
      )}

      {showMessage && (
      <LoveMessage
        onClose={() => {
          setShowMessage(false);
          audioRef.current.play(); // phát lại khi đóng nếu muốn
        }}
        onOpen={() => {
          audioRef.current.pause(); // tắt nhạc nền khi mở
        }}
      />
    )}
    </div>
  );
};

export default LoveSky;
