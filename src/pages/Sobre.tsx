import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ChatAssistant } from "@/components/ChatAssistant";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Clock, Facebook, Instagram, Youtube, Send } from "lucide-react";
import { useState } from "react";

export default function Sobre() {
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    telefone: "",
    cargo: "",
    assunto: "",
    mensagem: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement form submission
    console.log("Form submitted:", formData);
    alert("Mensagem enviada com sucesso! Entraremos em contato em breve.");
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-primary/10 to-background py-12">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-display font-bold text-center mb-4">
              Sobre a <span className="text-primary">APROFAR</span>
            </h1>
            <p className="text-muted-foreground text-center max-w-2xl mx-auto">
              Conheça a Associação dos Proprietários e Farmacêuticos do Estado de São Paulo
            </p>
          </div>
        </section>

        {/* Video Section */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl font-display font-bold text-center mb-8">
                O que é a APROFAR?
              </h2>
              <div className="aspect-video rounded-xl overflow-hidden shadow-xl">
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/vS9LNUv8Yn4"
                  title="O QUE É A APROFAR?"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                ></iframe>
              </div>
            </div>
          </div>
        </section>

        {/* Sede e Contato Section */}
        <section className="py-12 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Sede APROFAR */}
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-primary">
                    <MapPin className="w-5 h-5" />
                    Sede APROFAR
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2 text-muted-foreground">
                    <p className="font-semibold text-foreground">
                      Rua Maria Paula, 122
                    </p>
                    <p>Condomínio Edifício Las Vegas</p>
                    <p>Bela Vista, São Paulo - SP</p>
                    <p>CEP: 01319-907</p>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span>Segunda à sexta das 09:00 às 17:00</span>
                  </div>
                  {/* Google Maps Embed */}
                  <div className="aspect-video rounded-lg overflow-hidden border">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.0975631644894!2d-46.64244168502235!3d-23.56018678468244!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59ab3407f7e7%3A0x7b6d5c5c5c5c5c5c!2sR.%20Maria%20Paula%2C%20122%20-%20Bela%20Vista%2C%20S%C3%A3o%20Paulo%20-%20SP%2C%2001319-907!5e0!3m2!1spt-BR!2sbr!4v1234567890"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                  </div>
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() =>
                      window.open(
                        "https://www.google.com/maps/search/?api=1&query=Rua+Maria+Paula+122+Bela+Vista+São+Paulo+SP",
                        "_blank"
                      )
                    }
                  >
                    <MapPin className="w-4 h-4 mr-2" />
                    Abrir no Google Maps
                  </Button>
                </CardContent>
              </Card>

              {/* Redes Sociais */}
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="text-primary">
                    Contato e Redes Sociais
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <p className="text-muted-foreground">
                    Siga-nos nas redes sociais e fique por dentro de todas as novidades
                    do setor farmacêutico!
                  </p>
                  <div className="space-y-4">
                    <a
                      href="https://www.instagram.com/aprofar/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 p-4 rounded-lg bg-gradient-to-r from-purple-500/10 to-pink-500/10 hover:from-purple-500/20 hover:to-pink-500/20 transition-colors"
                    >
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                        <Instagram className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="font-semibold">Instagram</p>
                        <p className="text-sm text-muted-foreground">@aprofar</p>
                      </div>
                    </a>
                    <a
                      href="https://www.facebook.com/aprofarOficial"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 p-4 rounded-lg bg-blue-500/10 hover:bg-blue-500/20 transition-colors"
                    >
                      <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center">
                        <Facebook className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="font-semibold">Facebook</p>
                        <p className="text-sm text-muted-foreground">@APROFAR</p>
                      </div>
                    </a>
                    <a
                      href="https://www.youtube.com/@aprofarassociacao1532"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 p-4 rounded-lg bg-red-500/10 hover:bg-red-500/20 transition-colors"
                    >
                      <div className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center">
                        <Youtube className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="font-semibold">YouTube</p>
                        <p className="text-sm text-muted-foreground">
                          APROFAR ASSOCIAÇÃO
                        </p>
                      </div>
                    </a>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Contact Form Section */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto">
              <Card className="shadow-xl">
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl font-display text-primary">
                    Fale Conosco
                  </CardTitle>
                  <p className="text-muted-foreground">
                    Preencha o formulário abaixo e entraremos em contato
                  </p>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="nome">Nome *</Label>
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
                        <Label htmlFor="email">E-mail *</Label>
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
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="telefone">Telefone *</Label>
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
                      <div className="space-y-2">
                        <Label htmlFor="cargo">Cargo Profissional *</Label>
                        <Select
                          value={formData.cargo}
                          onValueChange={(value) =>
                            setFormData({ ...formData, cargo: value })
                          }
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Selecione seu cargo" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="responsavel-legal">
                              Responsável Legal / Representante
                            </SelectItem>
                            <SelectItem value="responsavel-tecnico">
                              Responsável Técnico(a) / Farmacêutico(a)
                            </SelectItem>
                            <SelectItem value="contador">
                              Contador(a) / Administrador(a)
                            </SelectItem>
                            <SelectItem value="outro">Outro</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="assunto">Assunto *</Label>
                      <Select
                        value={formData.assunto}
                        onValueChange={(value) =>
                          setFormData({ ...formData, assunto: value })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione o assunto" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="duvida">Dúvida</SelectItem>
                          <SelectItem value="associar">
                            Quero me Associar
                          </SelectItem>
                          <SelectItem value="servicos">
                            Quero informação sobre serviços
                          </SelectItem>
                          <SelectItem value="outro">Outro</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="mensagem">Mensagem *</Label>
                      <Textarea
                        id="mensagem"
                        placeholder="Escreva sua mensagem aqui..."
                        rows={5}
                        required
                        value={formData.mensagem}
                        onChange={(e) =>
                          setFormData({ ...formData, mensagem: e.target.value })
                        }
                      />
                    </div>
                    <Button type="submit" className="w-full" size="lg">
                      <Send className="w-4 h-4 mr-2" />
                      Enviar mensagem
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
