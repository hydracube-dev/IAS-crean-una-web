import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { CalendarPlus } from 'lucide-react';

export default function CTASection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section
      className="py-20 md:py-24 relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #1B3A6B 0%, #006847 50%, #E61D25 100%)' }}
    >
      {/* Overlay pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="max-w-3xl mx-auto px-6 text-center relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <img
            src="/trophy.png"
            alt="Trofeo"
            className="w-20 h-20 mx-auto mb-6 object-contain drop-shadow-2xl"
          />
          <h2 className="font-display text-3xl md:text-5xl font-black text-white uppercase tracking-tight">
            ¡Vive la Pasion del Futbol!
          </h2>
          <p className="font-body text-base md:text-lg text-white/90 mt-4 max-w-xl mx-auto">
            Del 11 de junio al 19 de julio de 2026, tres naciones, un solo deporte.
          </p>
          <button
            onClick={() => {
              const el = document.querySelector('#partidos');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 mt-8 font-accent text-base font-semibold bg-white text-[var(--dark-bg)] px-8 py-4 rounded-lg hover:bg-white/90 transition-all shadow-xl"
          >
            <CalendarPlus size={18} />
            Ver Calendario Completo
          </button>
        </motion.div>
      </div>
    </section>
  );
}
