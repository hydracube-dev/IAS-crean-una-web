import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Partidos', href: '#partidos' },
  { label: 'Sedes', href: '#sedes' },
  { label: 'Equipos', href: '#equipos' },
  { label: 'Horarios', href: '#horarios' },
  { label: 'Transmision', href: '#transmision' },
];

export default function NavHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 h-16 flex items-center transition-all duration-300 ${
        scrolled
          ? 'bg-[rgba(10,22,40,0.95)] backdrop-blur-xl border-b border-[var(--border-subtle)]'
          : 'bg-transparent'
      }`}
    >
      <div className="w-full max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2">
          <img src="/trophy.png" alt="Trophy" className="w-8 h-8 object-contain" />
          <span className="font-display font-black text-lg tracking-tight text-white">
            WORLD <span className="gradient-tri-text">CUP</span> 2026
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className="font-accent text-sm font-medium uppercase tracking-wider text-[var(--muted-text)] hover:text-white transition-colors"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden lg:block">
          <button
            onClick={() => handleNavClick('#partidos')}
            className="font-accent text-sm font-semibold bg-[var(--canada-red)] text-white px-5 py-2 rounded-lg hover:brightness-110 transition-all"
          >
            Ver Partidos
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden text-white p-2"
          aria-label="Menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 top-16 bg-[rgba(10,22,40,0.98)] z-40 p-6">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="font-accent text-lg font-medium uppercase tracking-wider text-[var(--muted-text)] hover:text-white transition-colors text-left py-2 border-b border-[var(--border-subtle)]"
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => handleNavClick('#partidos')}
              className="font-accent text-base font-semibold bg-[var(--canada-red)] text-white px-5 py-3 rounded-lg mt-4"
            >
              Ver Partidos
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
