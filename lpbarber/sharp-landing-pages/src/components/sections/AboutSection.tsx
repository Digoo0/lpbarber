import { Scissors, Award, Clock, Star } from "lucide-react";
import { barbershopConfig } from "@/config/barbershop";

const iconMap: Record<string, React.ElementType> = {
  scissors: Scissors,
  award: Award,
  clock: Clock,
  star: Star,
};

export function AboutSection() {
  const { about } = barbershopConfig;

  return (
    <section id="sobre" className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto fade-in-section">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">{about.title}</h2>
          <div className="w-16 h-1 bg-primary mx-auto mb-8 rounded-full" />
          
          <p className="text-lg text-muted-foreground text-center max-w-2xl mx-auto mb-12 leading-relaxed">
            {about.description}
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {about.highlights.map((item, i) => {
              const Icon = iconMap[item.icon] || Star;
              return (
                <div
                  key={i}
                  className="flex flex-col items-center text-center p-4 rounded-lg bg-card border border-border hover:border-primary/30 transition-colors"
                >
                  <Icon className="h-8 w-8 text-primary mb-3" />
                  <span className="text-sm font-medium text-foreground">{item.text}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
