import { Music2, Heart } from 'lucide-react';
import { SiInstagram, SiYoutube, SiSpotify, SiSoundcloud } from 'react-icons/si';

const socialLinks = [
  { icon: SiInstagram, href: '#', label: 'Instagram' },
  { icon: SiYoutube, href: '#', label: 'YouTube' },
  { icon: SiSpotify, href: '#', label: 'Spotify' },
  { icon: SiSoundcloud, href: '#', label: 'SoundCloud' },
];

const navLinks = [
  { label: 'Inicio', href: '#hero' },
  { label: 'Nosotros', href: '#about' },
  { label: 'Servicios', href: '#services' },
  { label: 'Contacto', href: '#contact' },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const appId = encodeURIComponent(typeof window !== 'undefined' ? window.location.hostname : 'xkalvr-music');

  return (
    <footer className="relative bg-card border-t border-border overflow-hidden">
      {/* Top gradient divider */}
      <div className="h-0.5 gradient-divider" />

      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] rounded-full bg-gold/4 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand column */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/assets/generated/xkalvr-logo.dim_300x300.png"
                alt="xkalvr music logo"
                className="w-12 h-12 object-contain"
              />
              <div>
                <div className="font-display text-2xl tracking-widest text-gold">XKALVR</div>
                <div className="text-xs tracking-[0.3em] uppercase text-muted-foreground">music</div>
              </div>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed mb-4">
              Productora y discográfica independiente. Creando el sonido del futuro desde hoy.
            </p>
            <p className="text-xs text-muted-foreground/60">
              Fundada por{' '}
              <span className="text-gold font-medium">Victor Mendivil</span>
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs font-semibold tracking-[0.3em] uppercase text-gold mb-5">
              Navegación
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-gold transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-xs font-semibold tracking-[0.3em] uppercase text-gold mb-5">
              Síguenos
            </h4>
            <div className="flex gap-4 mb-6">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center text-muted-foreground hover:text-gold hover:bg-gold/10 transition-all duration-200"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
            <p className="text-xs text-muted-foreground/60 leading-relaxed">
              Mantente al día con los últimos lanzamientos y noticias de xkalvr music.
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground/60 text-center sm:text-left">
            © {year} xkalvr music. Todos los derechos reservados.{' '}
            <span className="text-muted-foreground/40">Victor Mendivil</span>
          </p>
          <p className="text-xs text-muted-foreground/50 flex items-center gap-1.5">
            Built with{' '}
            <Heart size={12} className="text-petal-red fill-petal-red" />{' '}
            using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold hover:text-gold/80 transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
