import { barbershopConfig } from "@/config/barbershop";
import { Card, CardContent } from "@/components/ui/card";
import { User } from "lucide-react";

export function TeamSection() {
  const { professionals } = barbershopConfig;

  return (
    <section id="equipe" className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14 fade-in-section">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{professionals.title}</h2>
          <div className="w-16 h-1 bg-primary mx-auto mb-4 rounded-full" />
          <p className="text-muted-foreground max-w-xl mx-auto">{professionals.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto fade-in-section">
          {professionals.items.map((pro, i) => (
            <Card key={i} className="bg-card border-border hover:border-primary/30 transition-all duration-300 text-center group">
              <CardContent className="p-6">
                {/* 
                  FOTO DO PROFISSIONAL
                  Substitua o placeholder abaixo por:
                  <img src={pro.photo} alt={pro.name} className="w-24 h-24 rounded-full mx-auto mb-4 object-cover" />
                */}
                <div className="w-24 h-24 rounded-full mx-auto mb-4 bg-secondary flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                  <User className="h-10 w-10 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">{pro.name}</h3>
                <span className="text-primary text-sm font-medium">{pro.role}</span>
                <p className="text-sm text-muted-foreground mt-2">{pro.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
