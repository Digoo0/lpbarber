import { barbershopConfig } from "@/config/barbershop";
import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

export function TestimonialsSection() {
  const { testimonials } = barbershopConfig;

  return (
    <section id="depoimentos" className="py-20 md:py-28 bg-card/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14 fade-in-section">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{testimonials.title}</h2>
          <div className="w-16 h-1 bg-primary mx-auto mb-4 rounded-full" />
          <p className="text-muted-foreground max-w-xl mx-auto">{testimonials.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto fade-in-section">
          {testimonials.items.map((t, i) => (
            <Card key={i} className="bg-card border-border hover:border-primary/20 transition-colors">
              <CardContent className="p-6">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4 italic">
                  "{t.text}"
                </p>
                <span className="text-foreground font-semibold text-sm">{t.name}</span>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
