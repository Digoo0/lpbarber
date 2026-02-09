import { barbershopConfig } from "@/config/barbershop";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  const { hero } = barbershopConfig;

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* 
        BACKGROUND — Para trocar por uma imagem:
        1. Adicione a imagem em src/assets/ 
        2. Importe: import bgImage from "@/assets/hero-bg.jpg"
        3. Adicione style={{ backgroundImage: `url(${bgImage})` }} ao div abaixo
        4. Remova o gradiente se preferir
      */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-secondary" />
      
      {/* Decorative gold line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent" />

      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-3xl mx-auto fade-in-section visible">
          <div className="inline-block mb-6 px-4 py-1.5 border border-primary/30 rounded-full">
            <span className="text-primary text-sm font-medium tracking-widest uppercase">
              {barbershopConfig.slogan}
            </span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-foreground leading-tight mb-6 tracking-tight">
            {hero.title}
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            {hero.subtitle}
          </p>
          
          <Button asChild size="lg" className="text-lg px-10 py-6 rounded-full font-semibold shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-shadow">
            <a href={hero.ctaUrl} id="btn-agendar-hero">{hero.ctaText}</a>
          </Button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-muted-foreground/30 rounded-full flex justify-center pt-2">
          <div className="w-1 h-3 bg-primary rounded-full" />
        </div>
      </div>
    </section>
  );
}
