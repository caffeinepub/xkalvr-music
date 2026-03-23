import { Star, Disc3, Users, Zap } from 'lucide-react';

const stats = [
  { value: '100%', label: 'Independiente', icon: Star },
  { value: '∞', label: 'Creatividad', icon: Zap },
  { value: '1', label: 'Visión', icon: Disc3 },
  { value: '♾', label: 'Pasión', icon: Users },
];

export default function AboutSection() {
  return (
    <section id="about" className="relative py-28 px-6 overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 left-0 right-0 h-px gradient-divider" />
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-0 w-96 h-96 rounded-full bg-petal-orange/4 blur-3xl -translate-y-1/2" />
        <div className="absolute top-1/2 right-0 w-96 h-96 rounded-full bg-petal-green/4 blur-3xl -translate-y-1/2" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section label */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-8 h-0.5 bg-gold" />
          <span className="text-xs font-medium tracking-[0.3em] uppercase text-gold">
            Sobre Nosotros
          </span>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <div>
            <h2 className="font-display text-5xl md:text-6xl lg:text-7xl text-foreground leading-tight mb-6">
              EL SELLO QUE{' '}
              <span className="text-gold glow-gold-sm">SUENA</span>{' '}
              DIFERENTE
            </h2>

            <div className="w-16 h-0.5 gradient-divider rounded-full mb-8" />

            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              <strong className="text-foreground">xkalvr music</strong> es una productora y
              discográfica independiente fundada por{' '}
              <strong className="text-gold">Victor Mendivil</strong>, con una visión clara:
              crear música auténtica que trascienda géneros y fronteras.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-6">
              Desde nuestros estudios, trabajamos con artistas emergentes y consolidados para
              dar vida a proyectos musicales únicos. Cada producción lleva el sello de calidad,
              creatividad y pasión que nos define.
            </p>

            <p className="text-muted-foreground leading-relaxed">
              Creemos en el poder de la música para conectar personas, contar historias y
              transformar vidas. Eso es xkalvr music — más que un sello, una familia.
            </p>
          </div>

          {/* Right: Stats + Logo */}
          <div className="flex flex-col items-center gap-10">
            {/* Logo display */}
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-gold/10 blur-2xl scale-110" />
              <img
                src="/assets/generated/xkalvr-logo.dim_300x300.png"
                alt="xkalvr music logo"
                className="relative w-48 h-48 object-contain logo-glow"
              />
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
              {stats.map(({ value, label, icon: Icon }) => (
                <div
                  key={label}
                  className="bg-card rounded-lg p-5 card-glow transition-all duration-300 text-center"
                >
                  <Icon size={20} className="text-gold mx-auto mb-2" />
                  <div className="font-display text-3xl text-gold mb-1">{value}</div>
                  <div className="text-xs text-muted-foreground tracking-wider uppercase">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px gradient-divider" />
    </section>
  );
}
