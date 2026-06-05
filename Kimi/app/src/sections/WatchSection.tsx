import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Tv, Radio, Globe, ExternalLink, Check } from 'lucide-react';

interface BroadcastInfo {
  country: string;
  badgeClass: string;
  channels: string[];
  platforms: string[];
  cta: string;
  ctaUrl: string;
  icon: React.ReactNode;
}

const broadcasts: BroadcastInfo[] = [
  {
    country: 'Estados Unidos',
    badgeClass: 'bg-[var(--usa-blue)]',
    channels: ['FOX Sports (ingles)', 'Telemundo (espanol)'],
    platforms: ['fuboTV', 'Sling TV', 'Hulu + Live TV', 'YouTube TV'],
    cta: 'Visitar FOX Sports',
    ctaUrl: 'https://www.foxsports.com',
    icon: <Tv size={48} className="text-[var(--usa-blue)]" />,
  },
  {
    country: 'Mexico',
    badgeClass: 'bg-[var(--mexico-green)]',
    channels: ['Televisa', 'TV Azteca', 'TUDN'],
    platforms: ['Vix', 'Blim TV'],
    cta: 'Ver en Vix',
    ctaUrl: 'https://www.vix.com',
    icon: <Radio size={48} className="text-[var(--mexico-green)]" />,
  },
  {
    country: 'Canada',
    badgeClass: 'bg-[var(--canada-red)]',
    channels: ['CTV', 'TSN', 'RDS'],
    platforms: ['TSN Direct', 'DAZN'],
    cta: 'Visitar TSN',
    ctaUrl: 'https://www.tsn.ca',
    icon: <Tv size={48} className="text-[var(--canada-red)]" />,
  },
];

export default function WatchSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section id="transmision" className="py-20 md:py-24 bg-[var(--dark-bg)] border-t border-[var(--border-subtle)]">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Heading */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="font-accent text-xs uppercase tracking-[0.15em] text-[var(--canada-red)]">
            TRANSMISION EN VIVO
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-extrabold text-white mt-3">
            Donde Ver el Mundial
          </h2>
          <p className="font-body text-lg text-[var(--muted-text)] mt-3">
            No te pierdas ni un solo partido
          </p>
          <div className="w-16 h-[3px] gradient-tri mx-auto mt-4 rounded-full" />
        </motion.div>

        {/* Broadcast Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {broadcasts.map((b, i) => (
            <motion.div
              key={b.country}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-[var(--card-bg)] border border-[var(--border-subtle)] rounded-2xl p-8 hover:-translate-y-1 transition-all duration-300 relative"
            >
              {/* Country Badge */}
              <div className="absolute top-4 right-4">
                <span className={`${b.badgeClass} text-white font-accent text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md`}>
                  {b.country}
                </span>
              </div>

              {/* Icon */}
              <div className="mb-6">{b.icon}</div>

              {/* Channels */}
              <h4 className="font-display text-sm font-bold text-white mb-3 uppercase tracking-wide">
                Canales de TV
              </h4>
              <ul className="space-y-2 mb-5">
                {b.channels.map((ch) => (
                  <li key={ch} className="flex items-center gap-2 text-sm text-[var(--light-text)]">
                    <Check size={14} className="text-[var(--gold)] flex-shrink-0" />
                    {ch}
                  </li>
                ))}
              </ul>

              {/* Platforms */}
              <h4 className="font-display text-sm font-bold text-white mb-3 uppercase tracking-wide">
                Streaming
              </h4>
              <ul className="space-y-2 mb-6">
                {b.platforms.map((pl) => (
                  <li key={pl} className="flex items-center gap-2 text-sm text-[var(--muted-text)]">
                    <Globe size={14} className="flex-shrink-0" />
                    {pl}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href={b.ctaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-accent text-sm font-semibold text-[var(--gold)] hover:text-white transition-colors"
              >
                {b.cta} <ExternalLink size={14} />
              </a>
            </motion.div>
          ))}
        </div>

        {/* FIFA+ Note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12 p-6 bg-[var(--card-bg)] border border-[var(--border-subtle)] rounded-xl"
        >
          <Globe size={24} className="text-[var(--gold)] mx-auto mb-3" />
          <p className="font-body text-sm text-[var(--muted-text)] max-w-lg mx-auto">
            Para otros paises, consulta los derechos de transmision locales o visita{' '}
            <a
              href="https://www.fifa.com/fifaplus"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--gold)] hover:text-white transition-colors font-semibold"
            >
              FIFA+
            </a>{' '}
            para streaming gratuito de partidos seleccionados.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
