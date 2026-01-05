
import React, { useRef, useEffect } from 'react';

class Particle {
  theta: number;
  phi: number;
  x: number;
  y: number;
  z: number;
  ox: number;
  oy: number;
  oz: number;
  
  constructor(theta: number, phi: number) {
    this.theta = theta;
    this.phi = phi;
    this.x = 0;
    this.y = 0;
    this.z = 0;
    this.ox = 0;
    this.oy = 0;
    this.oz = 0;
  }
}

export const AnimatedOrb: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let particles: Particle[] = [];
    let mouse = { x: 0, y: 0 };
    let frame = 0;
    
    const PARTICLE_COUNT = 500;
    const RADIUS = 250;
    const FOV = 250;

    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = 600; 
    };

    const init = () => {
      resize();
      mouse.x = w / 2;
      mouse.y = h / 2;

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const theta = Math.random() * 2 * Math.PI;
        const phi = Math.acos(Math.random() * 2 - 1);
        particles.push(new Particle(theta, phi));
      }
    };
    
    const loop = () => {
      frame++;
      ctx.clearRect(0, 0, w, h);

      const rotationX = (mouse.y / h - 0.5) * 0.1;
      const rotationY = (mouse.x / w - 0.5) * 0.1 + frame * 0.001;

      for(const p of particles) {
        const sinPhi = Math.sin(p.phi);
        const cosPhi = Math.cos(p.phi);
        const sinTheta = Math.sin(p.theta);
        const cosTheta = Math.cos(p.theta);

        p.ox = RADIUS * sinPhi * cosTheta;
        p.oy = RADIUS * sinPhi * sinTheta;
        p.oz = RADIUS * cosPhi;
        
        // Add wavy motion
        const wave = Math.sin(frame * 0.02 + p.theta * 3) * 10;
        p.oz += wave;

        // 3D rotation
        const ry1 = p.oy * Math.cos(rotationX) - p.oz * Math.sin(rotationX);
        const rz1 = p.oy * Math.sin(rotationX) + p.oz * Math.cos(rotationX);

        const rx2 = p.ox * Math.cos(rotationY) - rz1 * Math.sin(rotationY);
        const rz2 = p.ox * Math.sin(rotationY) + rz1 * Math.cos(rotationY);

        p.x = rx2;
        p.y = ry1;
        p.z = rz2;
        
        // 3D to 2D projection
        const scale = FOV / (FOV + p.z);
        const projX = p.x * scale + w / 2;
        const projY = p.y * scale + h / 2;
        const projSize = Math.max(0, 1.5 * scale);
        
        // Drawing
        const alpha = Math.max(0, 0.5 - p.z / (RADIUS + 20));
        ctx.fillStyle = `rgba(124, 58, 237, ${alpha})`;
        ctx.beginPath();
        ctx.arc(projX, projY, projSize, 0, Math.PI * 2);
        ctx.fill();
      }
      
      animationFrameId = requestAnimationFrame(loop);
    };

    let animationFrameId: number;

    const handleMouseMove = (e: MouseEvent) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    };
    
    init();
    loop();

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 m-auto opacity-40 md:opacity-60" />;
};
