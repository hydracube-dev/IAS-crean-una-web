import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { CountUp } from 'countup.js';

const stats = [
  { value: 48, label: 'EQUIPOS', suffix: '' },
  { value: 104, label: 'PARTIDOS', suffix: '' },
  { value: 16, label: 'SEDES', suffix: '' },
  { value: 3, label: 'PAISES', suffix: '' },
];

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  alpha: number;
}

function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let particles: Particle[] = [];
    const colors = ['#E61D25', '#006847', '#1B3A6B', '#C9A227'];

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Init particles
    const count = Math.min(80, Math.floor((canvas.width * canvas.height) / 12000));
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5 - 0.2,
        radius: Math.random() * 3 + 1,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: Math.random() * 0.5 + 0.2,
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= 0.0005;

        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        if (p.alpha < 0.1) p.alpha = 0.6;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}

function StatCounter({ value, label, suffix }: { value: number; label: string; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const triggered = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !triggered.current) {
          triggered.current = true;
          new CountUp(el, value, { duration: 2.5, suffix }).start();
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [value, suffix]);

  return (
    <div className="flex flex-col items-center">
      <span
        ref={ref}
        className="font-display text-4xl md:text-6xl font-black gradient-gold-text"
      >
        0
      </span>
      <span className="font-accent text-xs md:text-sm uppercase tracking-widest text-[var(--muted-text)] mt-1">
        {label}
      </span>
    </div>
  );
}

export default function HeroSection() {
  const handleScroll = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/hero-bg.jpg"
          alt="Estadio"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(10,22,40,0.7)] to-[rgba(10,22,40,0.92)]" />
      </div>

      {/* Particles */}
      <ParticleCanvas />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto pt-20 pb-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          {/* Badge */}
          <div className="inline-block mb-6">
            <span className="font-accent text-sm font-semibold tracking-[0.15em] text-[var(--gold)] border border-[var(--gold)] px-5 py-2 rounded-full">
              11 JUNIO - 19 JULIO 2026
            </span>
          </div>

          {/* Title */}
          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white leading-tight drop-shadow-2xl">
            FIFA{' '}
            <span className="gradient-tri-text">WORLD</span>{' '}
            CUP
            <br />
            <span className="text-white">2026</span>
          </h1>

          {/* Subtitle */}
          <p className="mt-6 text-lg md:text-2xl font-body text-[var(--muted-text)]">
            <span className="text-[var(--usa-blue)] font-semibold drop-shadow-lg">Estados Unidos</span>
            {' | '}
            <span className="text-[var(--canada-red)] font-semibold">Canada</span>
            {' | '}
            <span className="text-[var(--mexico-green-light)] font-semibold">Mexico</span>
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => handleScroll('#partidos')}
              className="font-accent text-base font-semibold bg-[var(--canada-red)] text-white px-8 py-4 rounded-lg hover:brightness-110 transition-all shadow-lg"
            >
              Ver Calendario
            </button>
            <button
              onClick={() => handleScroll('#sedes')}
              className="font-accent text-base font-semibold bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg hover:bg-white hover:text-[var(--dark-bg)] transition-all"
            >
              Explorar Sedes
            </button>
          </div>
        </motion.div>
      </div>

      {/* Stats Bar */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="absolute bottom-0 left-0 right-0 bg-[rgba(10,22,40,0.85)] backdrop-blur-lg border-t border-[var(--border-subtle)]"
      >
        <div className="max-w-5xl mx-auto px-6 py-6 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`flex justify-center ${
                i < stats.length - 1 ? 'md:border-r md:border-[var(--border-subtle)]' : ''
              }`}
            >
              <StatCounter value={stat.value} label={stat.label} suffix={stat.suffix} />
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
