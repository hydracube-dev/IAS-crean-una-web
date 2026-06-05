import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { CalendarDays, MapPin, Trophy } from 'lucide-react';

interface Match {
  date: string;
  time: string;
  team1: string;
  team2: string;
  venue: string;
  group: string;
  badge?: string;
  flag1: string;
  flag2: string;
}

const matches: Match[] = [
  {
    date: '11 JUN', time: '15:00',
    team1: 'Mexico', team2: 'Sudafrica',
    venue: 'Estadio Azteca, Ciudad de Mexico', group: 'GRUPO A',
    badge: 'INAUGURAL', flag1: 'mx', flag2: 'za'
  },
  {
    date: '12 JUN', time: '21:00',
    team1: 'USA', team2: 'Paraguay',
    venue: 'SoFi Stadium, Los Angeles', group: 'GRUPO D',
    badge: 'GRUPO D', flag1: 'us', flag2: 'py'
  },
  {
    date: '13 JUN', time: '18:00',
    team1: 'Brasil', team2: 'Marruecos',
    venue: 'MetLife Stadium, NY/NJ', group: 'GRUPO C',
    badge: 'GRUPO C', flag1: 'br', flag2: 'ma'
  },
  {
    date: '14 JUN', time: '13:00',
    team1: 'Alemania', team2: 'Curacao',
    venue: 'NRG Stadium, Houston', group: 'GRUPO E',
    badge: 'GRUPO E', flag1: 'de', flag2: 'cw'
  },
  {
    date: '16 JUN', time: '15:00',
    team1: 'Francia', team2: 'Senegal',
    venue: 'MetLife Stadium, NY/NJ', group: 'GRUPO I',
    badge: 'GRUPO I', flag1: 'fr', flag2: 'sn'
  },
  {
    date: '16 JUN', time: '21:00',
    team1: 'Argentina', team2: 'Argelia',
    venue: 'Arrowhead Stadium, Kansas City', group: 'GRUPO J',
    badge: 'GRUPO J', flag1: 'ar', flag2: 'dz'
  },
];

function MatchCard({ match, index }: { match: Match; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-[var(--card-bg)] border border-[var(--border-subtle)] rounded-2xl p-5 hover:border-[var(--usa-blue)] hover:-translate-y-1 transition-all duration-300"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2 text-[var(--muted-text)]">
          <CalendarDays size={14} />
          <span className="font-accent text-xs uppercase tracking-wider">{match.date}</span>
          <span className="text-[var(--border-subtle)]">|</span>
          <span className="font-accent text-xs">{match.time}</span>
        </div>
        {match.badge === 'INAUGURAL' ? (
          <span className="flex items-center gap-1 text-[var(--gold)] font-accent text-xs font-semibold uppercase tracking-wider">
            <Trophy size={12} /> {match.badge}
          </span>
        ) : (
          <span className="font-accent text-xs font-medium uppercase tracking-wider text-[var(--muted-text)] bg-[var(--border-subtle)] px-2 py-1 rounded">
            {match.badge}
          </span>
        )}
      </div>

      {/* Teams */}
      <div className="flex items-center justify-center gap-4 mb-4">
        <div className="flex flex-col items-center gap-1 flex-1">
          <img
            src={`https://flagcdn.com/w80/${match.flag1}.png`}
            alt={match.team1}
            className="w-10 h-7 object-cover rounded shadow-md"
          />
          <span className="font-display text-sm font-bold text-white text-center leading-tight mt-1">
            {match.team1}
          </span>
        </div>
        <div className="font-display text-xl font-black text-[var(--canada-red)]">VS</div>
        <div className="flex flex-col items-center gap-1 flex-1">
          <img
            src={`https://flagcdn.com/w80/${match.flag2}.png`}
            alt={match.team2}
            className="w-10 h-7 object-cover rounded shadow-md"
          />
          <span className="font-display text-sm font-bold text-white text-center leading-tight mt-1">
            {match.team2}
          </span>
        </div>
      </div>

      {/* Venue */}
      <div className="flex items-center gap-2 text-[var(--muted-text)] border-t border-[var(--border-subtle)] pt-3">
        <MapPin size={12} />
        <span className="text-xs leading-tight">{match.venue}</span>
      </div>
    </motion.div>
  );
}

export default function MatchesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section id="partidos" className="py-20 md:py-24 bg-[var(--dark-bg)]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="font-accent text-xs uppercase tracking-[0.15em] text-[var(--canada-red)]">
            CALENDARIO
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-extrabold text-white mt-3">
            Partidos Destacados
          </h2>
          <p className="font-body text-lg text-[var(--muted-text)] mt-3">
            Los encuentros mas emocionantes del torneo
          </p>
          <div className="w-16 h-[3px] gradient-tri mx-auto mt-4 rounded-full" />
        </motion.div>

        {/* Matches Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {matches.map((match, i) => (
            <MatchCard key={i} match={match} index={i} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <button className="font-accent text-base font-semibold bg-[var(--usa-blue)] text-white px-8 py-4 rounded-lg hover:brightness-110 transition-all">
            Ver Calendario Completo
          </button>
        </motion.div>
      </div>
    </section>
  );
}
