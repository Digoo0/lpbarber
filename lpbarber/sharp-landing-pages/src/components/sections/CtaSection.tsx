import { barbershopConfig } from "@/config/barbershop";
import { Button } from "@/components/ui/button";

export function CtaSection() {
  const { cta, contact } = barbershopConfig;
  const whatsappUrl = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(contact.whatsappMessage)}`;

  return (
    <section className="py-20 md:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10" />
      <div className="absolute inset-0 border-y border-primary/20" />
      
      <div className="relative container mx-auto px-4 text-center fade-in-section">
        <h2 className="text-3xl md:text-5xl font-bold mb-4">{cta.title}</h2>
        <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-8">{cta.subtitle}</p>
        <Button asChild size="lg" className="text-lg px-10 py-6 rounded-full font-semibold shadow-lg shadow-primary/20">
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" id="btn-whatsapp-cta">
            {cta.buttonText}
          </a>
        </Button>
      </div>
    </section>
  );
}
