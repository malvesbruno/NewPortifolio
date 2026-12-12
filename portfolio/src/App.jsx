import React, { useEffect, useRef } from 'react';
import './App.css';
import Inicio from './pages/start';
// Uncomment below when you are ready to render your Inicio page:
// import Inicio from './pages/start';

const Starfield = ({ starCount = 200, shootingStarCount = 4 }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    const stars = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 1.5 + 0.5,
      opacity: Math.random(),
      speed: (Math.random() - 0.5) * 0.02,
    }));

    const createShootingStar = () => ({
      x: Math.random() * width * 1.2,
      y: Math.random() * height * 0.3 - 50,
      length: Math.random() * 80 + 40,
      speed: Math.random() * 8 + 6,
      angle: Math.PI / 4,
      opacity: 1,
    });

    const shootingStars = Array.from(
      { length: shootingStarCount },
      createShootingStar
    );

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      stars.forEach((star) => {
        star.opacity += star.speed;
        if (star.opacity <= 0.1 || star.opacity >= 1) {
          star.speed = -star.speed;
        }

        ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();
      });

      shootingStars.forEach((sStar, index) => {
        sStar.x -= Math.cos(sStar.angle) * sStar.speed;
        sStar.y += Math.sin(sStar.angle) * sStar.speed;
        sStar.opacity -= 0.012;

        if (sStar.opacity <= 0 || sStar.y > height || sStar.x < 0) {
          shootingStars[index] = createShootingStar();
        }

        const tailX = sStar.x + Math.cos(sStar.angle) * sStar.length;
        const tailY = sStar.y - Math.sin(sStar.angle) * sStar.length;

        const gradient = ctx.createLinearGradient(
          sStar.x,
          sStar.y,
          tailX,
          tailY
        );
        gradient.addColorStop(0, `rgba(255, 255, 255, ${sStar.opacity})`);
        gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');

        ctx.strokeStyle = gradient;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(sStar.x, sStar.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [starCount, shootingStarCount]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: -1,
        background: 'radial-gradient(ellipse at bottom, #1b2735 0%, #090a0f 100%)',
        pointerEvents: 'none',
      }}
    />
  );
};

function App() {
  return (
    <main style={{ color: 'white', padding: '2rem', position: 'relative', zIndex: 1 }}>
      <Starfield starCount={250} shootingStarCount={5} />
      <Inicio></Inicio>
    </main>
  );
}

export { Starfield };
export default App;
