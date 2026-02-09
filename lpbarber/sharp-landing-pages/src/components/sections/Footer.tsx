import { Instagram, Facebook } from "lucide-react";
import { barbershopConfig } from "@/config/barbershop";

export function Footer() {
  const { name, social } = barbershopConfig;
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border py-8">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="text-primary font-bold text-lg">{name}</span>

        <div className="flex items-center gap-4">
          {social.instagram && (
            <a
              href={social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="h-5 w-5" />
            </a>
          )}
          {social.facebook && (
            <a
              href={social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="Facebook"
            >
              <Facebook className="h-5 w-5" />
            </a>
          )}
        </div>

        <span className="text-sm text-muted-foreground">
          © {year} {name}. Todos os direitos reservados.
        </span>
      </div>
    </footer>
  );
}
