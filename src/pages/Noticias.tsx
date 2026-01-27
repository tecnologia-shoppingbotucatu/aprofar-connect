import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ChatAssistant } from "@/components/ChatAssistant";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Newspaper, Calendar, Bell, ArrowRight } from "lucide-react";

interface NewsItem {
  id: number;
  title: string;
  date: string;
  description: string;
  category: string;
  imageColor: string;
}

interface NewsMonth {
  month: string;
  year: string;
  news: NewsItem[];
}

const newsData: NewsMonth[] = [
  {
    month: "Janeiro",
    year: "2024",
    news: [
      {
        id: 1,
        title: "Nova Resolucao da ANVISA sobre Medicamentos Controlados",
        date: "25 de Janeiro de 2024",
        description:
          "A ANVISA publicou novas diretrizes para o controle e dispensacao de medicamentos controlados. Saiba como isso afeta sua farmacia.",
        category: "Legislacao",
        imageColor: "bg-blue-500",
      },
      {
        id: 2,
        title: "APROFAR Promove Curso de Capacitacao para Farmaceuticos",
        date: "18 de Janeiro de 2024",
        description:
          "Inscricoes abertas para o curso de atualizacao em atencao farmaceutica. Vagas limitadas para associados.",
        category: "Eventos",
        imageColor: "bg-primary",
      },
      {
        id: 3,
        title: "Alteracoes no ICMS para o Setor Farmaceutico em Sao Paulo",
        date: "10 de Janeiro de 2024",
        description:
          "O governo estadual anunciou mudancas na tributacao que impactam diretamente farmacias e drogarias paulistas.",
        category: "Tributacao",
        imageColor: "bg-orange-500",
      },
    ],
  },
  {
    month: "Dezembro",
    year: "2023",
    news: [
      {
        id: 4,
        title: "Balanco Anual: Conquistas da APROFAR em 2023",
        date: "28 de Dezembro de 2023",
        description:
          "Confira as principais realizacoes e avancos conquistados pela associacao ao longo do ano em beneficio dos associados.",
        category: "Institucional",
        imageColor: "bg-primary",
      },
      {
        id: 5,
        title: "Novas Regras para Venda de Antibioticos Entram em Vigor",
        date: "15 de Dezembro de 2023",
        description:
          "A partir de janeiro, novas exigencias para comercializacao de antibioticos serao implementadas. Prepare sua farmacia.",
        category: "Legislacao",
        imageColor: "bg-blue-500",
      },
      {
        id: 6,
        title: "Parceria com Distribuidoras Garante Descontos Exclusivos",
        date: "05 de Dezembro de 2023",
        description:
          "Associados APROFAR agora contam com condicoes especiais junto a principais distribuidoras do estado.",
        category: "Beneficios",
        imageColor: "bg-green-600",
      },
    ],
  },
];

const getCategoryBadgeVariant = (category: string) => {
  switch (category) {
    case "Legislacao":
      return "default";
    case "Eventos":
      return "secondary";
    case "Tributacao":
      return "destructive";
    case "Institucional":
      return "default";
    case "Beneficios":
      return "secondary";
    default:
      return "outline";
  }
};

export default function Noticias() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-primary/10 to-background py-12">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Newspaper className="w-10 h-10 text-primary" />
              <h1 className="text-4xl md:text-5xl font-display font-bold text-center">
                Noticias e <span className="text-primary">Comunicados</span>
              </h1>
            </div>
            <p className="text-muted-foreground text-center max-w-2xl mx-auto">
              Fique por dentro das ultimas novidades do setor farmaceutico e da APROFAR
            </p>
          </div>
        </section>

        {/* Alert Section */}
        <section className="py-8">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <Alert className="border-primary/50 bg-primary/5">
                <Bell className="h-5 w-5 text-primary" />
                <AlertTitle className="text-primary font-semibold">
                  Aviso Importante
                </AlertTitle>
                <AlertDescription className="text-muted-foreground">
                  Nesta aba voce encontrara as noticias do ultimo mes. Seja um(a) Associado(a) APROFAR
                  para receber as noticias e comunicados urgentes do mundo de farmacias e drogarias em
                  primeira mao!
                </AlertDescription>
              </Alert>
            </div>
          </div>
        </section>

        {/* News Sections by Month */}
        {newsData.map((monthData) => (
          <section key={`${monthData.month}-${monthData.year}`} className="py-8">
            <div className="container mx-auto px-4">
              <div className="max-w-6xl mx-auto">
                <div className="flex items-center gap-3 mb-6">
                  <Calendar className="w-6 h-6 text-primary" />
                  <h2 className="text-2xl font-display font-bold">
                    {monthData.month} {monthData.year}
                  </h2>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {monthData.news.map((newsItem) => (
                    <Card
                      key={newsItem.id}
                      className="shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden flex flex-col"
                    >
                      {/* Image Placeholder */}
                      <div
                        className={`${newsItem.imageColor} h-40 flex items-center justify-center`}
                      >
                        <Newspaper className="w-16 h-16 text-white/80" />
                      </div>

                      <CardHeader className="pb-2">
                        <div className="flex items-center justify-between mb-2">
                          <Badge variant={getCategoryBadgeVariant(newsItem.category)}>
                            {newsItem.category}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            {newsItem.date}
                          </span>
                        </div>
                        <CardTitle className="text-lg leading-tight">
                          {newsItem.title}
                        </CardTitle>
                      </CardHeader>

                      <CardContent className="flex-grow">
                        <p className="text-sm text-muted-foreground">
                          {newsItem.description}
                        </p>
                      </CardContent>

                      <CardFooter>
                        <Button variant="ghost" className="text-primary hover:text-primary/80 p-0">
                          Ler mais
                          <ArrowRight className="w-4 h-4 ml-1" />
                        </Button>
                      </CardFooter>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </section>
        ))}

        {/* CTA Section */}
        <section className="py-12 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="text-2xl font-display font-bold mb-4">
                Quer receber noticias em primeira mao?
              </h2>
              <p className="text-muted-foreground mb-6">
                Associe-se a APROFAR e tenha acesso a comunicados urgentes, atualizacoes
                legislativas e muito mais diretamente em seu e-mail.
              </p>
              <Button size="lg" className="font-semibold">
                Quero me Associar
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <ChatAssistant />
    </div>
  );
}
