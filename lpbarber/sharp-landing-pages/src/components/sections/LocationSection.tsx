import { MapPin, Clock, Phone, MessageCircle } from "lucide-react";
import { barbershopConfig } from "@/config/barbershop";
import { Button } from "@/components/ui/button";

export function LocationSection() {
  const { contact } = barbershopConfig;
  const whatsappUrl = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(contact.whatsappMessage)}`;

  return (
    <section id="contato" className="py-20 md:py-28 bg-card/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14 fade-in-section">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{contact.title}</h2>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full" />
        </div>

        <div className={`grid ${contact.showMap ? "lg:grid-cols-2" : "max-w-xl mx-auto"} gap-10 fade-in-section`}>
          {/* Info */}
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <MapPin className="h-5 w-5 text-primary mt-1 shrink-0" />
              <p className="text-foreground">{contact.address}</p>
            </div>

            <div className="flex items-start gap-4">
              <Phone className="h-5 w-5 text-primary mt-1 shrink-0" />
              <p className="text-foreground">{contact.phone}</p>
            </div>

            <div className="flex items-start gap-4">
              <Clock className="h-5 w-5 text-primary mt-1 shrink-0" />
              <div className="space-y-1">
                {contact.hours.map((h, i) => (
                  <p key={i} className="text-foreground">
                    <span className="font-medium">{h.days}:</span>{" "}
                    <span className="text-muted-foreground">{h.time}</span>
                  </p>
                ))}
              </div>
            </div>

            <Button asChild size="lg" className="w-full sm:w-auto rounded-full mt-4">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" id="btn-whatsapp">
                <MessageCircle className="h-5 w-5 mr-2" />
                Falar pelo WhatsApp
              </a>
            </Button>
          </div>

          {/* 
            GOOGLE MAPS
            ============
            Para trocar o mapa, substitua contact.mapEmbedUrl no arquivo src/config/barbershop.ts
            Para desativar, defina contact.showMap = false
          */}
          {contact.showMap && (
            <div className="map-container rounded-lg overflow-hidden border border-border h-[300px] lg:h-full min-h-[300px]">
              <iframe
                src={contact.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Localização da barbearia"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
