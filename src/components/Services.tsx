import { Newspaper, Briefcase, Handshake, ArrowRight } from "lucide-react";

const services = [
  {
    icon: Newspaper,
    title: "Jornal APROFAR",
    description: "Mantenha-se atualizado com as últimas notícias do setor e regulamentações.",
    linkText: "Ler edições",
    color: "blue",
  },
  {
    icon: Briefcase,
    title: "Bolsa de Emprego",
    description: "Conectamos talentos às melhores oportunidades no mercado farmacêutico paulista.",
    linkText: "Ver vagas",
    color: "green",
  },
  {
    icon: Handshake,
    title: "Parcerias",
    description: "Benefícios e descontos exclusivos com empresas parceiras para nossos associados.",
    linkText: "Conheça parceiros",
    color: "red",
  },
];

const colorStyles = {
  blue: "bg-blue-50 dark:bg-blue-900/20 text-blue-600",
  green: "bg-primary/10 text-primary",
  red: "bg-accent/10 text-accent",
};

export function Services() {
  return (
    <section id="servicos" className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-display font-bold mb-4 text-foreground">Como ajudamos você?</h2>
          <p className="text-muted-foreground">Recursos exclusivos para proprietários e farmacêuticos.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="p-8 rounded-2xl border border-border bg-card hover:shadow-elegant transition-all duration-300 group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div
                className={`w-14 h-14 ${colorStyles[service.color as keyof typeof colorStyles]} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
              >
                <service.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-foreground">{service.title}</h3>
              <p className="text-muted-foreground mb-4">{service.description}</p>
              <a
                href="#"
                className="text-primary font-semibold inline-flex items-center gap-1 hover:gap-2 transition-all duration-300"
              >
                {service.linkText}
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
