import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface Team {
  name: string;
  code: string;
  conf: string;
}

const teams: Team[] = [
  // UEFA (16)
  { name: 'Inglaterra', code: 'gb-eng', conf: 'UEFA' },
  { name: 'Francia', code: 'fr', conf: 'UEFA' },
  { name: 'Croacia', code: 'hr', conf: 'UEFA' },
  { name: 'Noruega', code: 'no', conf: 'UEFA' },
  { name: 'Portugal', code: 'pt', conf: 'UEFA' },
  { name: 'Alemania', code: 'de', conf: 'UEFA' },
  { name: 'Paises Bajos', code: 'nl', conf: 'UEFA' },
  { name: 'Suiza', code: 'ch', conf: 'UEFA' },
  { name: 'Escocia', code: 'gb-sct', conf: 'UEFA' },
  { name: 'Espana', code: 'es', conf: 'UEFA' },
  { name: 'Austria', code: 'at', conf: 'UEFA' },
  { name: 'Belgica', code: 'be', conf: 'UEFA' },
  { name: 'Bosnia y Herz.', code: 'ba', conf: 'UEFA' },
  { name: 'Suecia', code: 'se', conf: 'UEFA' },
  { name: 'Turquia', code: 'tr', conf: 'UEFA' },
  { name: 'Chequia', code: 'cz', conf: 'UEFA' },
  // CONMEBOL (6)
  { name: 'Argentina', code: 'ar', conf: 'CONMEBOL' },
  { name: 'Brasil', code: 'br', conf: 'CONMEBOL' },
  { name: 'Colombia', code: 'co', conf: 'CONMEBOL' },
  { name: 'Ecuador', code: 'ec', conf: 'CONMEBOL' },
  { name: 'Paraguay', code: 'py', conf: 'CONMEBOL' },
  { name: 'Uruguay', code: 'uy', conf: 'CONMEBOL' },
  // CONCACAF (6)
  { name: 'Estados Unidos', code: 'us', conf: 'CONCACAF' },
  { name: 'Canada', code: 'ca', conf: 'CONCACAF' },
  { name: 'Mexico', code: 'mx', conf: 'CONCACAF' },
  { name: 'Curacao', code: 'cw', conf: 'CONCACAF' },
  { name: 'Haiti', code: 'ht', conf: 'CONCACAF' },
  { name: 'Panama', code: 'pa', conf: 'CONCACAF' },
  // CAF (10)
  { name: 'Argelia', code: 'dz', conf: 'CAF' },
  { name: 'Cabo Verde', code: 'cv', conf: 'CAF' },
  { name: 'Egipto', code: 'eg', conf: 'CAF' },
  { name: 'Ghana', code: 'gh', conf: 'CAF' },
  { name: 'Costa de Marfil', code: 'ci', conf: 'CAF' },
  { name: 'Marruecos', code: 'ma', conf: 'CAF' },
  { name: 'Senegal', code: 'sn', conf: 'CAF' },
  { name: 'Sudafrica', code: 'za', conf: 'CAF' },
  { name: 'Tunez', code: 'tn', conf: 'CAF' },
  { name: 'RD Congo', code: 'cd', conf: 'CAF' },
  // AFC (9)
  { name: 'Australia', code: 'au', conf: 'AFC' },
  { name: 'Iran', code: 'ir', conf: 'AFC' },
  { name: 'Japon', code: 'jp', conf: 'AFC' },
  { name: 'Jordania', code: 'jo', conf: 'AFC' },
  { name: 'Uzbekistan', code: 'uz', conf: 'AFC' },
  { name: 'Qatar', code: 'qa', conf: 'AFC' },
  { name: 'Arabia Saudita', code: 'sa', conf: 'AFC' },
  { name: 'Corea del Sur', code: 'kr', conf: 'AFC' },
  { name: 'Iraq', code: 'iq', conf: 'AFC' },
  // OFC (1)
  { name: 'Nueva Zelanda', code: 'nz', conf: 'OFC' },
];

const filters = ['TODOS', 'UEFA', 'CONMEBOL', 'CONCACAF', 'CAF', 'AFC', 'OFC'];

export default function TeamsSection() {
  const [activeFilter, setActiveFilter] = useState('TODOS');
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const filtered = activeFilter === 'TODOS' ? teams : teams.filter((t) => t.conf === activeFilter);

  return (
    <section id="equipos" className="py-20 md:py-24 bg-[var(--dark-bg)] border-t border-[var(--border-subtle)]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-10"
        >
          <span className="font-accent text-xs uppercase tracking-[0.15em] text-[var(--canada-red)]">
            48 SELECCIONES
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-extrabold text-white mt-3">
            Equipos Participantes
          </h2>
          <p className="font-body text-lg text-[var(--muted-text)] mt-3">
            La edicion mas grande de la historia del mundial
          </p>
          <div className="w-16 h-[3px] gradient-tri mx-auto mt-4 rounded-full" />
        </motion.div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`font-accent text-xs font-medium uppercase tracking-wider px-4 py-2 rounded-full border transition-all ${
                activeFilter === f
                  ? 'bg-[var(--usa-blue)] text-white border-[var(--usa-blue)]'
                  : 'bg-transparent text-[var(--muted-text)] border-[var(--border-subtle)] hover:border-[var(--muted-text)] hover:text-white'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Teams Grid */}
        <motion.div
          layout
          className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3"
        >
          {filtered.map((team, i) => (
            <motion.div
              key={team.code}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: i * 0.01 }}
              className="bg-[var(--card-bg)] rounded-xl p-3 flex flex-col items-center gap-2 hover:scale-105 hover:border hover:border-[var(--border-subtle)] transition-all duration-200 cursor-default"
            >
              <img
                src={`https://flagcdn.com/w80/${team.code}.png`}
                alt={team.name}
                className="w-12 h-8 sm:w-14 sm:h-9 object-cover rounded shadow-md"
                loading="lazy"
              />
              <span className="font-body text-[11px] sm:text-xs text-white text-center leading-tight">
                {team.name}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* Count */}
        <p className="text-center text-[var(--muted-text)] font-accent text-sm mt-6 uppercase tracking-wider">
          Mostrando {filtered.length} de {teams.length} equipos
        </p>
      </div>
    </section>
  );
}
