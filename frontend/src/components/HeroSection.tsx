import { Music, ChevronDown } from 'lucide-react';

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center hero-bg overflow-hidden pt-20"
    >
      {/* Decorative background rings */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[600px] rounded-full border border-gold/5 animate-spin-slow" />
        <div className="absolute w-[800px] h-[800px] rounded-full border border-gold/3" style={{ animationDuration: '30s' }} />
        <div className="absolute w-[400px] h-[400px] rounded-full border border-petal-purple/10" />
      </div>

      {/* Floating color orbs */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-petal-red/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full bg-petal-teal/5 blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-1/3 w-48 h-48 rounded-full bg-petal-purple/5 blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-5xl mx-auto">
        {/* Logo */}
        <div className="mb-8 animate-float">
          <img
            src="/assets/generated/xkalvr-logo.dim_300x300.png"
            alt="xkalvr music logo - flor colorida con cara sonriente y pétalos de colores"
            className="w-40 h-40 md:w-56 md:h-56 object-contain logo-glow"
          />
        </div>

        {/* Label badge */}
        <div className="flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full border border-gold/30 bg-gold/5">
          <Music size={14} className="text-gold" />
          <span className="text-xs font-medium tracking-[0.3em] uppercase text-gold">
            Productora & Discográfica
          </span>
        </div>

        {/* Main heading */}
        <h1 className="font-display text-7xl md:text-9xl lg:text-[11rem] tracking-widest text-gold glow-gold leading-none mb-4">
          XKALVR
        </h1>
        <h2 className="font-display text-3xl md:text-5xl lg:text-6xl tracking-[0.5em] text-foreground/80 mb-8">
          MUSIC
        </h2>

        {/* Gradient divider */}
        <div className="w-48 h-0.5 gradient-divider rounded-full mb-8" />

        {/* Tagline */}
        <p className="text-lg md:text-xl text-muted-foreground font-light tracking-wide max-w-2xl mb-4">
          Donde la música cobra vida. Producción, mezcla y lanzamientos
          que definen el sonido de una generación.
        </p>

        {/* Founder credit */}
        <p className="text-sm tracking-[0.25em] uppercase text-muted-foreground/70 mb-12">
          Fundada por{' '}
          <span className="text-gold font-semibold tracking-wider">Victor Mendivil</span>
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mb-16">
          <a
            href="#services"
            className="px-8 py-3 bg-gold text-background font-semibold tracking-widest uppercase text-sm rounded-sm hover:bg-gold/90 transition-all duration-200 hover:shadow-glow-gold"
          >
            Nuestros Servicios
          </a>
          <a
            href="#about"
            className="px-8 py-3 border border-gold/40 text-gold font-semibold tracking-widest uppercase text-sm rounded-sm hover:bg-gold/10 transition-all duration-200"
          >
            Conoce el Sello
          </a>
        </div>

        {/* Scroll indicator */}
        <a
          href="#about"
          className="flex flex-col items-center gap-2 text-muted-foreground/50 hover:text-gold transition-colors duration-200 animate-pulse-glow"
        >
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <ChevronDown size={20} />
        </a>
      </div>

      {/* Petal color strip at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-1 gradient-divider" />
    </section>
  );
}
