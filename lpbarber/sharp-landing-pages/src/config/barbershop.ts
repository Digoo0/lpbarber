/**
 * =============================================
 * CONFIGURAÇÃO DA BARBEARIA
 * =============================================
 * 
 * Este arquivo centraliza TODOS os textos, dados e configurações da landing page.
 * Para personalizar para um novo cliente, basta alterar os valores abaixo.
 * 
 * COMO USAR:
 * 1. Troque o nome, slogan e textos da barbearia
 * 2. Atualize os serviços, profissionais e depoimentos
 * 3. Altere o número do WhatsApp e endereço
 * 4. Substitua o link do Google Maps
 * 5. Para cores, edite as variáveis CSS em src/index.css
 */

export const barbershopConfig = {
  // ===== INFORMAÇÕES GERAIS =====
  name: "Barbearia Premium",
  slogan: "Estilo & Tradição",
  
  // ===== HERO SECTION =====
  hero: {
    title: "Onde Estilo Encontra Tradição",
    subtitle: "Cortes precisos, barba impecável e uma experiência que vai além do visual. Agende seu horário e descubra o melhor da barbearia moderna.",
    ctaText: "Agendar Horário",
    ctaUrl: "#contato", // Link do botão principal (pode ser URL de agendamento externo)
  },

  // ===== SOBRE =====
  about: {
    title: "Sobre Nós",
    description: "Há mais de 10 anos transformando a experiência masculina de cuidados pessoais. Nossa barbearia combina técnicas clássicas com tendências modernas, em um ambiente pensado para você relaxar e sair renovado.",
    highlights: [
      { icon: "scissors", text: "Mais de 10 anos de experiência" },
      { icon: "award", text: "Profissionais certificados" },
      { icon: "clock", text: "Pontualidade garantida" },
      { icon: "star", text: "Produtos premium importados" },
    ],
  },

  // ===== SERVIÇOS =====
  // Para adicionar/remover serviços, basta editar este array
  services: {
    title: "Nossos Serviços",
    subtitle: "Cada serviço é uma experiência única, pensada nos mínimos detalhes.",
    items: [
      {
        icon: "scissors",
        name: "Corte Masculino",
        description: "Corte personalizado com acabamento perfeito e produtos de qualidade.",
        price: "R$ 45,00",
      },
      {
        icon: "flame",
        name: "Barba Completa",
        description: "Modelagem com navalha, toalha quente e produtos hidratantes.",
        price: "R$ 35,00",
      },
      {
        icon: "sparkles",
        name: "Corte + Barba",
        description: "Combo completo para quem quer sair impecável da cabeça ao queixo.",
        price: "R$ 70,00",
      },
      {
        icon: "droplets",
        name: "Tratamento Capilar",
        description: "Hidratação profunda e tratamento para cabelos danificados.",
        price: "R$ 55,00",
      },
      {
        icon: "palette",
        name: "Coloração",
        description: "Pintura e luzes com produtos profissionais de primeira linha.",
        price: "R$ 80,00",
      },
      {
        icon: "crown",
        name: "Dia do Noivo",
        description: "Pacote especial com corte, barba, hidratação e relaxamento.",
        price: "R$ 150,00",
      },
    ],
  },

  // ===== PROFISSIONAIS =====
  // Substitua as URLs das fotos pelos links reais das imagens dos profissionais
  professionals: {
    title: "Nossos Profissionais",
    subtitle: "Uma equipe de especialistas prontos para cuidar do seu visual.",
    items: [
      {
        name: "Carlos Silva",
        role: "Master Barber",
        description: "15 anos de experiência em cortes clássicos e modernos.",
      },
      {
        name: "Rafael Santos",
        role: "Barbeiro Sênior",
        description: "Especialista em degradê e barba artística.",
      },
      {
        name: "Lucas Oliveira",
        role: "Barbeiro",
        description: "Expert em coloração e tratamentos capilares.",
      },
    ],
  },

  // ===== DEPOIMENTOS =====
  testimonials: {
    title: "O Que Dizem Nossos Clientes",
    subtitle: "A satisfação dos nossos clientes é nosso maior orgulho.",
    items: [
      {
        name: "André Martins",
        text: "Melhor barbearia da cidade! Ambiente top, atendimento nota 10 e saio sempre satisfeito.",
        rating: 5,
      },
      {
        name: "Pedro Henrique",
        text: "Frequento há 3 anos e nunca me decepcionei. Profissionais qualificados e muito atenciosos.",
        rating: 5,
      },
      {
        name: "Marcos Vinícius",
        text: "O combo corte + barba é impecável. Recomendo de olhos fechados para qualquer homem que se valoriza.",
        rating: 5,
      },
    ],
  },

  // ===== CTA SECTION =====
  cta: {
    title: "Pronto Para Mudar Seu Visual?",
    subtitle: "Agende agora mesmo e venha viver a experiência da melhor barbearia da região.",
    buttonText: "Agendar Pelo WhatsApp",
  },

  // ===== CONTATO & LOCALIZAÇÃO =====
  contact: {
    title: "Localização & Contato",
    address: "Rua das Tesouras, 123 — Centro, São Paulo - SP",
    phone: "(11) 99999-9999",
    
    // Número do WhatsApp (com código do país, sem espaços ou traços)
    whatsappNumber: "5511999999999",
    whatsappMessage: "Olá! Gostaria de agendar um horário na Barbearia Premium.",
    
    // Horário de funcionamento
    hours: [
      { days: "Segunda a Sexta", time: "09:00 — 20:00" },
      { days: "Sábado", time: "09:00 — 18:00" },
      { days: "Domingo", time: "Fechado" },
    ],

    /**
     * GOOGLE MAPS
     * ============
     * Para trocar o mapa:
     * 1. Acesse Google Maps e busque o endereço da barbearia
     * 2. Clique em "Compartilhar" > "Incorporar um mapa"
     * 3. Copie a URL do atributo src do iframe
     * 4. Cole abaixo substituindo a URL atual
     * 
     * Para DESATIVAR o mapa, defina showMap como false
     */
    showMap: true,
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.1975!2d-46.6334!3d-23.5505!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDMzJzAxLjgiUyA0NsKwMzgnMDAuMiJX!5e0!3m2!1spt-BR!2sbr!4v1234567890",
  },

  // ===== REDES SOCIAIS =====
  // Deixe vazio ("") para não exibir o ícone
  social: {
    instagram: "https://instagram.com/barbeariapremium",
    facebook: "https://facebook.com/barbeariapremium",
    tiktok: "",
  },

  // ===== NAVEGAÇÃO =====
  nav: [
    { label: "Início", href: "#inicio" },
    { label: "Sobre", href: "#sobre" },
    { label: "Serviços", href: "#servicos" },
    { label: "Equipe", href: "#equipe" },
    { label: "Depoimentos", href: "#depoimentos" },
    { label: "Contato", href: "#contato" },
  ],
};
