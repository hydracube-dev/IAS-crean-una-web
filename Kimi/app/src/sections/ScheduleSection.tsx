import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, Clock } from 'lucide-react';

interface ScheduleMatch {
  match: string;
  date: string;
  et: string;
  cdt: string;
  pst: string;
  venue: string;
}

const groupA: ScheduleMatch[] = [
  { match: 'Mexico vs Sudafrica', date: '11 JUN', et: '16:00', cdt: '15:00', pst: '13:00', venue: 'Estadio Azteca, CDMX' },
  { match: 'Corea del Sur vs Chequia', date: '11 JUN', et: '23:00', cdt: '22:00', pst: '20:00', venue: 'Estadio Akron, GDL' },
  { match: 'Chequia vs Sudafrica', date: '18 JUN', et: '12:00', cdt: '11:00', pst: '09:00', venue: 'Mercedes-Benz, Atlanta' },
  { match: 'Mexico vs Corea del Sur', date: '18 JUN', et: '23:00', cdt: '22:00', pst: '20:00', venue: 'Estadio Akron, GDL' },
  { match: 'Chequia vs Mexico', date: '24 JUN', et: '23:00', cdt: '22:00', pst: '20:00', venue: 'Estadio Azteca, CDMX' },
  { match: 'Sudafrica vs Corea del Sur', date: '24 JUN', et: '23:00', cdt: '22:00', pst: '20:00', venue: 'Estadio BBVA, MTY' },
];

const groupB: ScheduleMatch[] = [
  { match: 'Canada vs Bosnia y Herz.', date: '12 JUN', et: '15:00', cdt: '14:00', pst: '12:00', venue: 'BMO Field, Toronto' },
  { match: 'Qatar vs Suiza', date: '13 JUN', et: '15:00', cdt: '14:00', pst: '12:00', venue: "Levi's Stadium, SF" },
  { match: 'Suiza vs Bosnia y Herz.', date: '18 JUN', et: '15:00', cdt: '14:00', pst: '12:00', venue: 'SoFi Stadium, LA' },
  { match: 'Canada vs Qatar', date: '18 JUN', et: '18:00', cdt: '17:00', pst: '15:00', venue: 'BC Place, Vancouver' },
  { match: 'Suiza vs Canada', date: '24 JUN', et: '15:00', cdt: '14:00', pst: '12:00', venue: 'BC Place, Vancouver' },
  { match: 'Bosnia y Herz. vs Qatar', date: '24 JUN', et: '15:00', cdt: '14:00', pst: '12:00', venue: 'Lumen Field, Seattle' },
];

const groupUS: ScheduleMatch[] = [
  { match: 'USA vs Paraguay', date: '12 JUN', et: '21:00', cdt: '20:00', pst: '18:00', venue: 'SoFi Stadium, LA' },
  { match: 'USA vs Australia', date: '19 JUN', et: '15:00', cdt: '14:00', pst: '12:00', venue: 'Lumen Field, Seattle' },
  { match: 'Turquia vs USA', date: '25 JUN', et: '22:00', cdt: '21:00', pst: '19:00', venue: 'SoFi Stadium, LA' },
];

type GroupKey = 'A' | 'B' | 'US';

const groups: { key: GroupKey; label: string; data: ScheduleMatch[] }[] = [
  { key: 'A', label: 'Grupo A (Mexico)', data: groupA },
  { key: 'B', label: 'Grupo B (Canada)', data: groupB },
  { key: 'US', label: 'Grupo D (USA)', data: groupUS },
];

function ScheduleTable({ matches }: { matches: ScheduleMatch[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[600px]">
        <thead>
          <tr className="bg-[var(--usa-blue)] text-white">
            <th className="font-accent text-xs uppercase tracking-wider text-left px-4 py-3 rounded-tl-lg">Partido</th>
            <th className="font-accent text-xs uppercase tracking-wider text-left px-4 py-3">Fecha</th>
            <th className="font-accent text-xs uppercase tracking-wider text-center px-4 py-3">Hora ET</th>
            <th className="font-accent text-xs uppercase tracking-wider text-center px-4 py-3">Hora CDT</th>
            <th className="font-accent text-xs uppercase tracking-wider text-center px-4 py-3">Hora PST</th>
            <th className="font-accent text-xs uppercase tracking-wider text-left px-4 py-3 rounded-tr-lg">Sede</th>
          </tr>
        </thead>
        <tbody>
          {matches.map((m, i) => (
            <tr
              key={i}
              className={`border-b border-[var(--border-subtle)] ${
                i % 2 === 0 ? 'bg-[var(--card-bg)]' : 'bg-[rgba(255,255,255,0.02)]'
              } hover:bg-[rgba(255,255,255,0.04)] transition-colors`}
            >
              <td className="font-body text-sm text-white px-4 py-3 font-semibold">{m.match}</td>
              <td className="font-accent text-xs text-[var(--muted-text)] px-4 py-3 uppercase">{m.date}</td>
              <td className="font-body text-sm text-[var(--canada-red)] px-4 py-3 text-center font-semibold">{m.et}</td>
              <td className="font-body text-sm text-[var(--mexico-green-light)] px-4 py-3 text-center font-semibold">{m.cdt}</td>
              <td className="font-body text-sm text-[var(--usa-blue)] px-4 py-3 text-center font-semibold">{m.pst}</td>
              <td className="font-body text-xs text-[var(--muted-text)] px-4 py-3">{m.venue}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ScheduleSection() {
  const [expandedGroup, setExpandedGroup] = useState<GroupKey>('A');
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const toggleGroup = (key: GroupKey) => {
    setExpandedGroup(expandedGroup === key ? ('' as GroupKey) : key);
  };

  return (
    <section
      id="horarios"
      className="py-20 md:py-24"
      style={{ background: 'linear-gradient(180deg, #0D1F3C 0%, var(--dark-bg) 100%)' }}
    >
      <div className="max-w-5xl mx-auto px-6">
        {/* Section Heading */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <span className="font-accent text-xs uppercase tracking-[0.15em] text-[var(--canada-red)]">
            NO TE PIERDAS NADA
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-extrabold text-white mt-3">
            Horarios por Pais
          </h2>
          <p className="font-body text-lg text-[var(--muted-text)] mt-3">
            Consulta los horarios de los partidos en tu zona horaria
          </p>
          <div className="w-16 h-[3px] gradient-tri mx-auto mt-4 rounded-full" />
        </motion.div>

        {/* Legend */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
          <div className="flex items-center gap-1.5">
            <Clock size={14} className="text-[var(--canada-red)]" />
            <span className="font-accent text-xs text-[var(--muted-text)] uppercase">ET = Este (NY)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock size={14} className="text-[var(--mexico-green-light)]" />
            <span className="font-accent text-xs text-[var(--muted-text)] uppercase">CDT = Centro (Mexico)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock size={14} className="text-[var(--usa-blue)]" />
            <span className="font-accent text-xs text-[var(--muted-text)] uppercase">PST = Pacifico (LA)</span>
          </div>
        </div>

        {/* Expandable Groups */}
        <div className="space-y-3">
          {groups.map((group) => (
            <div key={group.key} className="rounded-xl overflow-hidden border border-[var(--border-subtle)]">
              <button
                onClick={() => toggleGroup(group.key)}
                className="w-full flex items-center justify-between px-5 py-4 bg-[var(--card-bg)] hover:bg-[rgba(255,255,255,0.02)] transition-colors"
              >
                <span className="font-display text-sm font-bold text-white">{group.label}</span>
                {expandedGroup === group.key ? (
                  <ChevronUp size={18} className="text-[var(--muted-text)]" />
                ) : (
                  <ChevronDown size={18} className="text-[var(--muted-text)]" />
                )}
              </button>
              <AnimatePresence>
                {expandedGroup === group.key && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <ScheduleTable matches={group.data} />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {/* Note */}
        <p className="text-center text-xs text-[var(--muted-text)] mt-6">
          *Todos los horarios son locales. El horario de verano puede afectar algunas zonas.
        </p>
      </div>
    </section>
  );
}
