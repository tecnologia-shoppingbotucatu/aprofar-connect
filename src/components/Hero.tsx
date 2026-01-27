import { Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-pharmacy.jpg";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-12 pb-24 hero-pattern">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Content */}
          <div className="flex-1 text-center lg:text-left">
            <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-6 animate-fade-in-up">
              Desde 1994 apoiando o setor
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-foreground leading-tight mb-6 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
              Bem-vindo à <span className="text-primary">APROFAR</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              Unindo proprietários oficiais e profissionais de farmácia do Estado de São Paulo para um setor farmacêutico mais forte e ético.
            </p>
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
              <Button size="lg" className="shadow-primary">
                Saiba Mais Sobre Nós
              </Button>
              <Button size="lg" variant="outline">
                Nossos Serviços
              </Button>
            </div>
          </div>

          {/* Image */}
          <div className="flex-1 relative animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
            {/* Background blur effect */}
            <div className="absolute -top-12 -right-12 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
            
            {/* Main image */}
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-elegant border-8 border-card">
              <img
                src={heroImage}
                alt="Profissional de Farmácia"
                className="w-full h-[400px] object-cover"
              />
            </div>

            {/* Stats card */}
            <div className="absolute -bottom-6 -left-6 bg-card p-6 rounded-xl shadow-elegant border border-border hidden md:block animate-float">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">+3.000</p>
                  <p className="text-sm text-muted-foreground">Membros Ativos</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
