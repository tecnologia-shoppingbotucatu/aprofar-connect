import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ChatAssistant } from "@/components/ChatAssistant";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, ExternalLink, Calendar } from "lucide-react";

// Mock data for journal editions
const journalEditions = [
  {
    id: 1,
    title: "Edição Janeiro 2024",
    date: "Janeiro 2024",
    description: "Novidades do setor farmacêutico para o início do ano",
    driveUrl: "https://drive.google.com/drive/folders/1DHxUDGlGPATPWROlSH7m7EKrLYHZqkGf",
  },
  {
    id: 2,
    title: "Edição Dezembro 2023",
    date: "Dezembro 2023",
    description: "Retrospectiva do ano e tendências para 2024",
    driveUrl: "https://drive.google.com/drive/folders/1DHxUDGlGPATPWROlSH7m7EKrLYHZqkGf",
  },
  {
    id: 3,
    title: "Edição Novembro 2023",
    date: "Novembro 2023",
    description: "Atualizações regulatórias e eventos do mês",
    driveUrl: "https://drive.google.com/drive/folders/1DHxUDGlGPATPWROlSH7m7EKrLYHZqkGf",
  },
  {
    id: 4,
    title: "Edição Outubro 2023",
    date: "Outubro 2023",
    description: "Especial: Dia do Farmacêutico",
    driveUrl: "https://drive.google.com/drive/folders/1DHxUDGlGPATPWROlSH7m7EKrLYHZqkGf",
  },
  {
    id: 5,
    title: "Edição Setembro 2023",
    date: "Setembro 2023",
    description: "Novas legislações e impactos no setor",
    driveUrl: "https://drive.google.com/drive/folders/1DHxUDGlGPATPWROlSH7m7EKrLYHZqkGf",
  },
  {
    id: 6,
    title: "Edição Agosto 2023",
    date: "Agosto 2023",
    description: "Cobertura do Congresso APROFAR",
    driveUrl: "https://drive.google.com/drive/folders/1DHxUDGlGPATPWROlSH7m7EKrLYHZqkGf",
  },
];

export default function Jornal() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-primary/10 to-background py-12">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-display font-bold text-center mb-4">
              Jornal <span className="text-primary">APROFAR</span>
            </h1>
            <p className="text-muted-foreground text-center max-w-2xl mx-auto">
              Mantenha-se informado com as últimas edições do Jornal APROFAR
            </p>
          </div>
        </section>

        {/* View All Editions Button */}
        <section className="py-8">
          <div className="container mx-auto px-4 text-center">
            <Button
              size="lg"
              className="gap-2"
              onClick={() =>
                window.open(
                  "https://drive.google.com/drive/folders/1DHxUDGlGPATPWROlSH7m7EKrLYHZqkGf",
                  "_blank"
                )
              }
            >
              <ExternalLink className="w-5 h-5" />
              Ver todas as edições
            </Button>
          </div>
        </section>

        {/* Journal Editions Grid */}
        <section className="py-12 bg-muted/30">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-display font-bold text-center mb-8">
              Edições Recentes
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {journalEditions.map((edition) => (
                <Card key={edition.id} className="shadow-lg hover:shadow-xl transition-shadow">
                  <CardHeader>
                    {/* Placeholder thumbnail */}
                    <div className="aspect-[4/3] bg-gradient-to-br from-primary/20 to-primary/5 rounded-lg flex items-center justify-center mb-4">
                      <FileText className="w-16 h-16 text-primary/50" />
                    </div>
                    <CardTitle className="text-lg">{edition.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-2 text-muted-foreground text-sm mb-2">
                      <Calendar className="w-4 h-4" />
                      <span>{edition.date}</span>
                    </div>
                    <p className="text-muted-foreground text-sm">
                      {edition.description}
                    </p>
                  </CardContent>
                  <CardFooter>
                    <Button
                      variant="outline"
                      className="w-full gap-2"
                      onClick={() => window.open(edition.driveUrl, "_blank")}
                    >
                      <ExternalLink className="w-4 h-4" />
                      Ler edição
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="py-12">
          <div className="container mx-auto px-4 text-center">
            <Card className="max-w-2xl mx-auto shadow-xl">
              <CardContent className="py-8">
                <FileText className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-display font-bold mb-2">
                  Acesse o Arquivo Completo
                </h3>
                <p className="text-muted-foreground mb-6">
                  Todas as edições do Jornal APROFAR estão disponíveis para consulta em nosso
                  arquivo digital no Google Drive.
                </p>
                <Button
                  size="lg"
                  className="gap-2"
                  onClick={() =>
                    window.open(
                      "https://drive.google.com/drive/folders/1DHxUDGlGPATPWROlSH7m7EKrLYHZqkGf",
                      "_blank"
                    )
                  }
                >
                  <ExternalLink className="w-5 h-5" />
                  Ver todas as edições
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
      <Footer />
      <ChatAssistant />
    </div>
  );
}
