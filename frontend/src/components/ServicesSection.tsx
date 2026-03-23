import { Mic2, Sliders, Radio, Music4, Headphones, Globe } from 'lucide-react';

const services = [
  {
    icon: Mic2,
    title: 'Producción Musical',
    description:
      'Creamos beats, arreglos y producciones completas desde cero. Trabajamos contigo para capturar tu sonido único y llevarlo al siguiente nivel.',
    colorClass: 'service-card-red',
    iconColor: 'text-petal-red',
    bgColor: 'bg-petal-red/10',
  },
  {
    icon: Sliders,
    title: 'Mezcla & Masterización',
    description:
      'Ingeniería de audio profesional para que tu música suene perfecta en cualquier plataforma. Mezcla detallada y masterización de nivel mundial.',
    colorClass: 'service-card-orange',
    iconColor: 'text-petal-orange',
    bgColor: 'bg-petal-orange/10',
  },
  {
    icon: Radio,
    title: 'Lanzamientos Oficiales',
    description:
      'Distribución y lanzamiento de tu música en todas las plataformas digitales: Spotify, Apple Music, YouTube Music y más.',
    colorClass: 'service-card-green',
    iconColor: 'text-petal-green',
    bgColor: 'bg-petal-green/10',
  },
  {
    icon: Music4,
    title: 'Composición & Letras',
    description:
      'Equipo creativo de compositores y letristas para desarrollar canciones que conecten emocionalmente con tu audiencia.',
    colorClass: 'service-card-teal',
    iconColor: 'text-petal-teal',
    bgColor: 'bg-petal-teal/10',
  },
  {
    icon: Headphones,
    title: 'Grabación en Estudio',
    description:
      'Sesiones de grabación en ambiente profesional con equipamiento de alta gama para capturar cada detalle de tu interpretación.',
    colorClass: 'service-card-purple',
    iconColor: 'text-petal-purple',
    bgColor: 'bg-petal-purple/10',
  },
  {
    icon: Globe,
    title: 'Desarrollo Artístico',
    description:
      'Acompañamiento integral para artistas: imagen, branding, estrategia digital y desarrollo de carrera a largo plazo.',
    colorClass: 'service-card-gold',
    iconColor: 'text-gold',
    bgColor: 'bg-gold/10',
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="relative py-28 px-6 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full bg-gold/3 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section label */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-8 h-0.5 bg-gold" />
          <span className="text-xs font-medium tracking-[0.3em] uppercase text-gold">
            Lo Que Hacemos
          </span>
        </div>

        <div className="mb-16">
          <h2 className="font-display text-5xl md:text-6xl lg:text-7xl text-foreground leading-tight mb-4">
            NUESTROS{' '}
            <span className="text-gold glow-gold-sm">SERVICIOS</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Todo lo que necesitas para llevar tu música desde la idea hasta el mundo.
            Producción integral con el estándar xkalvr.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map(({ icon: Icon, title, description, colorClass, iconColor, bgColor }) => (
            <article
              key={title}
              className={`bg-card rounded-lg p-7 card-glow transition-all duration-300 hover:-translate-y-1 ${colorClass}`}
            >
              <div className={`w-12 h-12 rounded-lg ${bgColor} flex items-center justify-center mb-5`}>
                <Icon size={22} className={iconColor} />
              </div>
              <h3 className="font-semibold text-foreground text-lg mb-3 tracking-wide">
                {title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {description}
              </p>
            </article>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="mt-16 rounded-xl border border-gold/20 bg-card p-10 text-center card-glow">
          <img
            src="/assets/generated/xkalvr-logo.dim_300x300.png"
            alt="xkalvr music"
            className="w-16 h-16 object-contain mx-auto mb-4 logo-glow"
          />
          <h3 className="font-display text-3xl md:text-4xl text-gold glow-gold-sm mb-3">
            ¿LISTO PARA CREAR?
          </h3>
          <p className="text-muted-foreground mb-6 max-w-lg mx-auto">
            Únete a la familia xkalvr music y lleva tu proyecto musical al siguiente nivel.
            Contáctanos y hagamos historia juntos.
          </p>
          <a
            id="contact"
            href="mailto:contacto@xkalvrmusic.com"
            className="inline-block px-10 py-3 bg-gold text-background font-semibold tracking-widest uppercase text-sm rounded-sm hover:bg-gold/90 transition-all duration-200 hover:shadow-glow-gold"
          >
            Contáctanos
          </a>
        </div>
      </div>
    </section>
  );
}
