import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ChatAssistant } from "@/components/ChatAssistant";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";
import { Handshake, Send } from "lucide-react";
import { useState } from "react";

const partners = [
  {
    name: "BeeOz",
    description: "Produtos à base de Mel e Plantas",
    logo: "https://res.cloudinary.com/do4yne8px/image/upload/v1769536819/unnamed_lwh5io.png",
    website: "https://beeoz.com.br/",
  },
  {
    name: "Pádua Dedetizadora",
    description: "Controle de pragas e dedetização",
    logo: "https://yata-apix-da704572-757e-49fa-85ce-219b4e31c25e.s3-object.locaweb.com.br/45982b34e0a54ce8ada0b1d3935680c0.png",
  },
  {
    name: "FISK",
    description: "Escola de idiomas",
    logo: "https://yata-apix-da704572-757e-49fa-85ce-219b4e31c25e.s3-object.locaweb.com.br/841a44a5246e412698eb194fd1e9c617.png",
  },
  {
    name: "CCPinfo",
    description: "Soluções em tecnologia",
    logo: "https://yata-apix-da704572-757e-49fa-85ce-219b4e31c25e.s3-object.locaweb.com.br/59f3f23636ac461c9d9d26bb1bb38332.png",
  },
];

export default function Parcerias() {
  const [formData, setFormData] = useState({
    nome: "",
    empresa: "",
    email: "",
    telefone: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement form submission
    console.log("Form submitted:", formData);
    alert("Solicitacao enviada com sucesso! Entraremos em contato em breve.");
    setFormData({
      nome: "",
      empresa: "",
      email: "",
      telefone: "",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-primary/10 to-background py-12">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-display font-bold text-center mb-4">
              <span className="text-primary">Parcerias</span>
            </h1>
            <p className="text-muted-foreground text-center max-w-2xl mx-auto">
              Conheca nossos parceiros e faca parte dessa rede de beneficios exclusivos para associados APROFAR
            </p>
          </div>
        </section>

        {/* Partners Carousel Section */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-center gap-3 mb-8">
              <Handshake className="w-8 h-8 text-primary" />
              <h2 className="text-2xl md:text-3xl font-display font-bold text-center">
                Parceiros Oficiais APROFAR
              </h2>
            </div>
            <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-10">
              Empresas parceiras que oferecem condicoes especiais para os associados da APROFAR
            </p>

            {/* Carousel for larger screens */}
            <div className="hidden md:block">
              <Carousel
                opts={{
                  align: "start",
                  loop: true,
                }}
                className="w-full max-w-5xl mx-auto"
              >
                <CarouselContent className="-ml-2 md:-ml-4">
                  {partners.map((partner, index) => (
                    <CarouselItem
                      key={index}
                      className="pl-2 md:pl-4 md:basis-1/3 lg:basis-1/3"
                    >
                      <Card className="h-full hover:shadow-lg transition-shadow">
                        <CardContent className="flex flex-col items-center justify-center p-6">
                          <div className="w-32 h-32 flex items-center justify-center mb-4">
                            <img
                              src={partner.logo}
                              alt={partner.name}
                              className="max-w-full max-h-full object-contain"
                            />
                          </div>
                          <h3 className="font-semibold text-lg text-center mb-2">
                            {partner.name}
                          </h3>
                          <p className="text-sm text-muted-foreground text-center">
                            {partner.description}
                          </p>
                        </CardContent>
                      </Card>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="-left-12" />
                <CarouselNext className="-right-12" />
              </Carousel>
            </div>

            {/* Grid for mobile screens */}
            <div className="md:hidden grid grid-cols-1 sm:grid-cols-2 gap-4">
              {partners.map((partner, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="flex flex-col items-center justify-center p-6">
                    <div className="w-28 h-28 flex items-center justify-center mb-4">
                      <img
                        src={partner.logo}
                        alt={partner.name}
                        className="max-w-full max-h-full object-contain"
                      />
                    </div>
                    <h3 className="font-semibold text-center mb-2">
                      {partner.name}
                    </h3>
                    <p className="text-sm text-muted-foreground text-center">
                      {partner.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Partnership Form Section */}
        <section className="py-12 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto">
              <Card className="shadow-xl">
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl font-display text-primary">
                    Seja tambem um(a) parceiro(a) APROFAR
                  </CardTitle>
                  <p className="text-muted-foreground">
                    Preencha o formulario abaixo para se tornar um parceiro oficial
                  </p>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="nome">Nome do(a) requerente *</Label>
                      <Input
                        id="nome"
                        placeholder="Seu nome completo"
                        required
                        value={formData.nome}
                        onChange={(e) =>
                          setFormData({ ...formData, nome: e.target.value })
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="empresa">
                        Empresa/Servico de Pessoa Fisica do(a) requerente *
                      </Label>
                      <Textarea
                        id="empresa"
                        placeholder="Descreva sua empresa ou servico..."
                        rows={3}
                        required
                        value={formData.empresa}
                        onChange={(e) =>
                          setFormData({ ...formData, empresa: e.target.value })
                        }
                      />
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="email">E-mail para contato *</Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="seu@email.com"
                          required
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="telefone">Telefone para contato *</Label>
                        <Input
                          id="telefone"
                          type="tel"
                          placeholder="(11) 99999-9999"
                          required
                          value={formData.telefone}
                          onChange={(e) =>
                            setFormData({ ...formData, telefone: e.target.value })
                          }
                        />
                      </div>
                    </div>
                    <Button type="submit" className="w-full" size="lg">
                      <Send className="w-4 h-4 mr-2" />
                      Enviar
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <ChatAssistant />
    </div>
  );
}
