import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ChatAssistant } from "@/components/ChatAssistant";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Send, Briefcase } from "lucide-react";
import { useState } from "react";

export default function BolsaEmprego() {
  const [formData, setFormData] = useState({
    nomeCompleto: "",
    idade: "",
    nacionalidade: "",
    telefone: "",
    email: "",
    sobreVoce: "",
    formacao: "",
    experiencia: "",
    habilidades: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement form submission
    console.log("Form submitted:", formData);
    alert("Currículo enviado com sucesso! Entraremos em contato em breve.");
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-primary/10 to-background py-12">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-display font-bold text-center mb-4">
              Bolsa de <span className="text-primary">Emprego</span>
            </h1>
            <p className="text-muted-foreground text-center max-w-2xl mx-auto">
              Conectando talentos ao mercado farmacêutico
            </p>
          </div>
        </section>

        {/* Video Section */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl font-display font-bold text-center mb-8">
                Conheça a Bolsa de Emprego APROFAR
              </h2>
              <div className="aspect-video rounded-xl overflow-hidden shadow-xl">
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/5KXaRNNeSLo"
                  title="BOLSA EMPREGO APROFAR"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                ></iframe>
              </div>
            </div>
          </div>
        </section>

        {/* Curriculum Form Section */}
        <section className="py-12 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto">
              <Card className="shadow-xl">
                <CardHeader className="text-center">
                  <div className="flex justify-center mb-4">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                      <Briefcase className="w-8 h-8 text-primary" />
                    </div>
                  </div>
                  <CardTitle className="text-2xl font-display text-primary">
                    Formulário de Currículo
                  </CardTitle>
                  <p className="text-muted-foreground">
                    Preencha os campos abaixo para enviar seu currículo
                  </p>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Nome Completo */}
                    <div className="space-y-2">
                      <Label htmlFor="nomeCompleto">Nome Completo *</Label>
                      <Input
                        id="nomeCompleto"
                        placeholder="Seu nome completo"
                        required
                        value={formData.nomeCompleto}
                        onChange={(e) =>
                          setFormData({ ...formData, nomeCompleto: e.target.value })
                        }
                      />
                    </div>

                    {/* Idade e Nacionalidade */}
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="idade">Idade *</Label>
                        <Input
                          id="idade"
                          type="number"
                          placeholder="Sua idade"
                          required
                          min="16"
                          max="100"
                          value={formData.idade}
                          onChange={(e) =>
                            setFormData({ ...formData, idade: e.target.value })
                          }
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="nacionalidade">Nacionalidade *</Label>
                        <Input
                          id="nacionalidade"
                          placeholder="Ex: Brasileiro(a)"
                          required
                          value={formData.nacionalidade}
                          onChange={(e) =>
                            setFormData({ ...formData, nacionalidade: e.target.value })
                          }
                        />
                      </div>
                    </div>

                    {/* Telefone e Email */}
                    <div className="grid md:grid-cols-2 gap-4">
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
                    </div>

                    {/* Sobre você e cargos */}
                    <div className="space-y-2">
                      <Label htmlFor="sobreVoce">
                        Fale um pouco de você e o(s) cargos em farmácias e drogarias que gostaria *
                      </Label>
                      <Textarea
                        id="sobreVoce"
                        placeholder="Conte-nos sobre você, seus objetivos profissionais e quais cargos você tem interesse em atuar..."
                        rows={4}
                        required
                        value={formData.sobreVoce}
                        onChange={(e) =>
                          setFormData({ ...formData, sobreVoce: e.target.value })
                        }
                      />
                    </div>

                    {/* Formação */}
                    <div className="space-y-2">
                      <Label htmlFor="formacao">Descreva sua formação *</Label>
                      <Textarea
                        id="formacao"
                        placeholder="Descreva sua formação acadêmica, cursos técnicos, graduação, pós-graduação..."
                        rows={3}
                        required
                        value={formData.formacao}
                        onChange={(e) =>
                          setFormData({ ...formData, formacao: e.target.value })
                        }
                      />
                    </div>

                    {/* Experiência */}
                    <div className="space-y-2">
                      <Label htmlFor="experiencia">
                        Descreva sua experiência{" "}
                        <span className="text-muted-foreground font-normal">
                          (opcional - se ainda não tem, não se preocupe!)
                        </span>
                      </Label>
                      <Textarea
                        id="experiencia"
                        placeholder="Descreva suas experiências profissionais anteriores, estágios, trabalhos voluntários..."
                        rows={3}
                        value={formData.experiencia}
                        onChange={(e) =>
                          setFormData({ ...formData, experiencia: e.target.value })
                        }
                      />
                    </div>

                    {/* Habilidades extras */}
                    <div className="space-y-2">
                      <Label htmlFor="habilidades">
                        Habilidades extras (idiomas, cursos, ferramentas){" "}
                        <span className="text-muted-foreground font-normal">(opcional)</span>
                      </Label>
                      <Textarea
                        id="habilidades"
                        placeholder="Ex: Inglês intermediário, Excel avançado, curso de atendimento ao cliente..."
                        rows={3}
                        value={formData.habilidades}
                        onChange={(e) =>
                          setFormData({ ...formData, habilidades: e.target.value })
                        }
                      />
                    </div>

                    <Button type="submit" className="w-full" size="lg">
                      <Send className="w-4 h-4 mr-2" />
                      Enviar Currículo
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
