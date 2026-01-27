import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ChatAssistant } from "@/components/ChatAssistant";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Newspaper,
  Percent,
  Scale,
  Briefcase,
  Bell,
  FileText,
  Send,
} from "lucide-react";
import { useState } from "react";

const beneficios = [
  {
    icon: Newspaper,
    title: "Acesso ao Jornal APROFAR",
    description:
      "Receba em primeira mão todas as edições do Jornal APROFAR com notícias e atualizações do setor farmacêutico.",
  },
  {
    icon: Percent,
    title: "Descontos com parceiros",
    description:
      "Aproveite descontos exclusivos em produtos e serviços oferecidos por nossa rede de parceiros.",
  },
  {
    icon: Scale,
    title: "Suporte jurídico",
    description:
      "Conte com orientação jurídica especializada para questões relacionadas ao seu estabelecimento.",
  },
  {
    icon: Briefcase,
    title: "Bolsa de emprego",
    description:
      "Acesse oportunidades de emprego exclusivas e divulgue vagas disponíveis em sua farmácia.",
  },
  {
    icon: Bell,
    title: "Comunicados em primeira mão",
    description:
      "Seja o primeiro a saber sobre mudanças legislativas, eventos e novidades do setor.",
  },
];

export default function Associacao() {
  const [formData, setFormData] = useState({
    nomeCompleto: "",
    cpf: "",
    email: "",
    telefone: "",
    nomeFarmacia: "",
    cnpjFarmacia: "",
    endereco: "",
  });
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement form submission
    console.log("Form submitted:", formData);
    alert(
      "Cadastro enviado com sucesso! Entraremos em contato para finalizar sua associação."
    );
    setIsDialogOpen(false);
    setFormData({
      nomeCompleto: "",
      cpf: "",
      email: "",
      telefone: "",
      nomeFarmacia: "",
      cnpjFarmacia: "",
      endereco: "",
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
              Associação <span className="text-primary">APROFAR</span>
            </h1>
            <p className="text-muted-foreground text-center max-w-2xl mx-auto">
              Faça parte da maior associação de proprietários e farmacêuticos
              do Estado de São Paulo
            </p>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-display font-bold text-center mb-4">
              Benefícios de ser um <span className="text-primary">Associado</span>
            </h2>
            <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-10">
              Ao se associar à APROFAR, você terá acesso a diversos benefícios
              exclusivos que ajudarão no crescimento do seu negócio.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {beneficios.map((beneficio, index) => (
                <Card
                  key={index}
                  className="shadow-lg hover:shadow-xl transition-shadow duration-300"
                >
                  <CardHeader>
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                      <beneficio.icon className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{beneficio.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm">
                      {beneficio.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-12 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <FileText className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-2xl md:text-3xl font-display font-bold mb-6">
                Torne-se um <span className="text-primary">Associado</span>
              </h2>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Caso queira se tornar um Associado(a) clique no botão abaixo
                para ser redirecionado para o formulário de cadastro inicial
                para novos associados, preencha com os dados e entraremos em
                contato para finalizar sua Associação.
              </p>
              <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                  <Button size="lg" className="gap-2">
                    <FileText className="w-5 h-5" />
                    Ficha Cadastral Inicial
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle className="text-xl font-display text-primary">
                      Ficha Cadastral Inicial
                    </DialogTitle>
                    <DialogDescription>
                      Preencha os dados abaixo para iniciar seu processo de
                      associação. Entraremos em contato para finalizar.
                    </DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleSubmit} className="space-y-4 mt-4">
                    <div className="space-y-2">
                      <Label htmlFor="nomeCompleto">Nome completo *</Label>
                      <Input
                        id="nomeCompleto"
                        placeholder="Seu nome completo"
                        required
                        value={formData.nomeCompleto}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            nomeCompleto: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="cpf">CPF *</Label>
                        <Input
                          id="cpf"
                          placeholder="000.000.000-00"
                          required
                          value={formData.cpf}
                          onChange={(e) =>
                            setFormData({ ...formData, cpf: e.target.value })
                          }
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="telefone">Telefone *</Label>
                        <Input
                          id="telefone"
                          type="tel"
                          placeholder="(11) 99999-9999"
                          required
                          value={formData.telefone}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              telefone: e.target.value,
                            })
                          }
                        />
                      </div>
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
                    <div className="space-y-2">
                      <Label htmlFor="nomeFarmacia">Nome da Farmácia *</Label>
                      <Input
                        id="nomeFarmacia"
                        placeholder="Nome do estabelecimento"
                        required
                        value={formData.nomeFarmacia}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            nomeFarmacia: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="cnpjFarmacia">CNPJ da Farmácia *</Label>
                      <Input
                        id="cnpjFarmacia"
                        placeholder="00.000.000/0000-00"
                        required
                        value={formData.cnpjFarmacia}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            cnpjFarmacia: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="endereco">Endereço *</Label>
                      <Input
                        id="endereco"
                        placeholder="Endereço completo da farmácia"
                        required
                        value={formData.endereco}
                        onChange={(e) =>
                          setFormData({ ...formData, endereco: e.target.value })
                        }
                      />
                    </div>
                    <Button type="submit" className="w-full" size="lg">
                      <Send className="w-4 h-4 mr-2" />
                      Enviar Cadastro
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <ChatAssistant />
    </div>
  );
}
