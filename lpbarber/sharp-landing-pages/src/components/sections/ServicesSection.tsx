import { Scissors, Flame, Sparkles, Droplets, Palette, Crown } from "lucide-react";
import { barbershopConfig } from "@/config/barbershop";
import { Card, CardContent } from "@/components/ui/card";

const iconMap: Record<string, React.ElementType> = {
  scissors: Scissors,
  flame: Flame,
  sparkles: Sparkles,
  droplets: Droplets,
  palette: Palette,
  crown: Crown,
};

export function ServicesSection() {
  const { services } = barbershopConfig;

  return (
    <section id="servicos" className="py-20 md:py-28 bg-card/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14 fade-in-section">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{services.title}</h2>
          <div className="w-16 h-1 bg-primary mx-auto mb-4 rounded-full" />
          <p className="text-muted-foreground max-w-xl mx-auto">{services.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 fade-in-section">
          {services.items.map((service, i) => {
            const Icon = iconMap[service.icon] || Scissors;
            return (
              <Card
                key={i}
                className="group bg-card border-border hover:border-primary/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/5"
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <span className="text-primary font-bold text-lg">{service.price}</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2 text-foreground">{service.name}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{service.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
