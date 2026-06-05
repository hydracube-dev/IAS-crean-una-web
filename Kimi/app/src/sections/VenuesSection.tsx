import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MapPin, Users, CalendarDays } from 'lucide-react';

interface Venue {
  city: string;
  stadium: string;
  capacity: string;
  matches: number;
  country: 'canada' | 'usa' | 'mexico';
  image: string;
}

const venues: Venue[] = [
  // Canada
  { city: 'Vancouver', stadium: 'BC Place', capacity: '54,500', matches: 7, country: 'canada', image: '/stadium-vancouver.jpg' },
  { city: 'Toronto', stadium: 'BMO Field', capacity: '45,736', matches: 6, country: 'canada', image: '/stadium-toronto.jpg' },
  // USA
  { city: 'Seattle', stadium: 'Lumen Field', capacity: '69,000', matches: 6, country: 'usa', image: '/stadium-seattle.jpg' },
  { city: 'San Francisco', stadium: "Levi's Stadium", capacity: '70,909', matches: 6, country: 'usa', image: '/stadium-la.jpg' },
  { city: 'Los Angeles', stadium: 'SoFi Stadium', capacity: '70,240', matches: 8, country: 'usa', image: '/stadium-la.jpg' },
  { city: 'Dallas', stadium: 'AT&T Stadium', capacity: '92,967', matches: 9, country: 'usa', image: '/stadium-dallas.jpg' },
  { city: 'Houston', stadium: 'NRG Stadium', capacity: '72,220', matches: 7, country: 'usa', image: '/stadium-dallas.jpg' },
  { city: 'Kansas City', stadium: 'Arrowhead Stadium', capacity: '76,640', matches: 6, country: 'usa', image: '/stadium-dallas.jpg' },
  { city: 'Atlanta', stadium: 'Mercedes-Benz Stadium', capacity: '75,000', matches: 8, country: 'usa', image: '/stadium-atlanta.jpg' },
  { city: 'Boston', stadium: 'Gillette Stadium', capacity: '87,000', matches: 7, country: 'usa', image: '/stadium-atlanta.jpg' },
  { city: 'Philadelphia', stadium: 'Lincoln Financial Field', capacity: '69,328', matches: 6, country: 'usa', image: '/stadium-nynj.jpg' },
  { city: 'Miami', stadium: 'Hard Rock Stadium', capacity: '67,518', matches: 7, country: 'usa', image: '/stadium-atlanta.jpg' },
  { city: 'New York/NJ', stadium: 'MetLife Stadium', capacity: '87,523', matches: 8, country: 'usa', image: '/stadium-nynj.jpg' },
  // Mexico
  { city: 'Monterrey', stadium: 'Estadio BBVA', capacity: '53,500', matches: 4, country: 'mexico', image: '/stadium-monterrey.jpg' },
  { city: 'Guadalajara', stadium: 'Estadio Akron', capacity: '48,071', matches: 4, country: 'mexico', image: '/stadium-guadalajara.jpg' },
  { city: 'Ciudad de Mexico', stadium: 'Estadio Azteca', capacity: '87,523', matches: 5, country: 'mexico', image: '/stadium-mexicocity.jpg' },
];

const countryBadge = {
  canada: { label: 'CANADA', className: 'bg-[var(--canada-red)]' },
  usa: { label: 'EE.UU.', className: 'bg-[var(--usa-blue)]' },
  mexico: { label: 'MEXICO', className: 'bg-[var(--mexico-green)]' },
};

function VenueCard({ venue, index }: { venue: Venue; index: number }) {
  const badge = countryBadge[venue.country];
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="group bg-[var(--card-bg)] border border-[var(--border-subtle)] rounded-2xl overflow-hidden hover:-translate-y-1 hover:border-[var(--usa-blue)] transition-all duration-300"
    >
      <div className="relative aspect-video overflow-hidden">
        <img
          src={venue.image}
          alt={venue.stadium}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 right-3">
          <span className={`${badge.className} text-white font-accent text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md`}>
            {badge.label}
          </span>
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-display text-base font-bold text-white">{venue.stadium}</h3>
        <div className="flex items-center gap-1.5 text-[var(--muted-text)] mt-1">
          <MapPin size={12} />
          <span className="text-xs">{venue.city}</span>
        </div>
        <div className="flex items-center justify-between mt-3 pt-3 border-t border-[var(--border-subtle)]">
          <div className="flex items-center gap-1.5 text-[var(--muted-text)]">
            <Users size={12} />
            <span className="text-xs">{venue.capacity}</span>
          </div>
          <div className="flex items-center gap-1.5 text-[var(--muted-text)]">
            <CalendarDays size={12} />
            <span className="text-xs">{venue.matches} partidos</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function VenuesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const canadaCount = venues.filter((v) => v.country === 'canada').length;
  const usaCount = venues.filter((v) => v.country === 'usa').length;
  const mexicoCount = venues.filter((v) => v.country === 'mexico').length;

  return (
    <section
      id="sedes"
      className="py-20 md:py-24"
      style={{ background: 'linear-gradient(180deg, var(--dark-bg) 0%, #0D1F3C 50%, var(--dark-bg) 100%)' }}
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-6"
        >
          <span className="font-accent text-xs uppercase tracking-[0.15em] text-[var(--canada-red)]">
            16 CIUDADES
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-extrabold text-white mt-3">
            Sedes del Mundial
          </h2>
          <p className="font-body text-lg text-[var(--muted-text)] mt-3">
            De costa a costa, tres naciones unidas por el futbol
          </p>
          <div className="w-16 h-[3px] gradient-tri mx-auto mt-4 rounded-full" />
        </motion.div>

        {/* Country Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-6 mb-12"
        >
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[var(--usa-blue)]" />
            <span className="font-accent text-sm text-[var(--muted-text)] uppercase">{usaCount} sedes EE.UU.</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[var(--canada-red)]" />
            <span className="font-accent text-sm text-[var(--muted-text)] uppercase">{canadaCount} sedes Canada</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[var(--mexico-green)]" />
            <span className="font-accent text-sm text-[var(--muted-text)] uppercase">{mexicoCount} sedes Mexico</span>
          </div>
        </motion.div>

        {/* Venues Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {venues.map((venue, i) => (
            <VenueCard key={venue.city} venue={venue} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
