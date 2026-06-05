import { Trophy } from 'lucide-react';

const quickLinks = [
  { label: 'Inicio', href: '#' },
  { label: 'Partidos', href: '#partidos' },
  { label: 'Sedes', href: '#sedes' },
  { label: 'Equipos', href: '#equipos' },
];

const infoLinks = [
  { label: 'Horarios', href: '#horarios' },
  { label: 'Transmision', href: '#transmision' },
  { label: 'FAQ', href: '#' },
  { label: 'Contacto', href: '#' },
];

const socialLinks = [
  { label: 'FIFA', href: 'https://www.fifa.com' },
  { label: 'YouTube', href: 'https://youtube.com/FIFA' },
  { label: 'Instagram', href: 'https://instagram.com/fifaworldcup' },
  { label: 'X', href: 'https://x.com/FIFAWorldCup' },
];

export default function FooterSection() {
  const handleClick = (href: string) => {
    if (href.startsWith('#')) {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[var(--dark-bg)] relative">
      {/* Tri-color top border */}
      <div className="h-[3px] gradient-tri" />

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Logo & Tagline */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Trophy size={24} className="text-[var(--gold)]" />
              <span className="font-display font-black text-lg tracking-tight text-white">
                WORLD <span className="gradient-tri-text">CUP</span> 2026
              </span>
            </div>
            <p className="font-body text-sm text-[var(--muted-text)] leading-relaxed">
              La mayor fiesta del futbol. 48 equipos, 3 paises, un sueno.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-accent text-sm font-bold uppercase tracking-wider text-white mb-4">
              Links Rapidos
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => handleClick(link.href)}
                    className="font-body text-sm text-[var(--muted-text)] hover:text-white transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="font-accent text-sm font-bold uppercase tracking-wider text-white mb-4">
              Informacion
            </h4>
            <ul className="space-y-2">
              {infoLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => handleClick(link.href)}
                    className="font-body text-sm text-[var(--muted-text)] hover:text-white transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-accent text-sm font-bold uppercase tracking-wider text-white mb-4">
              Siguenos
            </h4>
            <ul className="space-y-2">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-body text-sm text-[var(--muted-text)] hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[var(--border-subtle)]">
        <div className="max-w-7xl mx-auto px-6 py-5 text-center">
          <p className="font-body text-xs text-[var(--muted-text)]">
            &copy; 2026 FIFA World Cup Guide. No es un sitio oficial de FIFA. Sitio informativo sin fines comerciales.
          </p>
        </div>
      </div>
    </footer>
  );
}
