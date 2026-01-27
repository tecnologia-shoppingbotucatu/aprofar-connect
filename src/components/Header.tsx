import { useState } from "react";
import { Menu, X, MessageCircle, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { label: "Início", href: "#", active: true },
  { label: "Sobre", href: "#sobre" },
  { label: "Serviços", href: "#servicos" },
  { label: "Associação", href: "#associacao" },
  { label: "Jornal", href: "#jornal" },
  { label: "Notícias", href: "#noticias" },
  { label: "Parcerias", href: "#parcerias" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 glass-nav border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex items-center">
              <div className="bg-card p-2 rounded-lg shadow-sm border border-border">
                <div className="h-10 md:h-12 flex items-center gap-2">
                  <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                    <span className="text-primary-foreground font-display font-bold text-lg">A</span>
                  </div>
                  <span className="font-display font-bold text-foreground text-xl hidden sm:block">APROFAR</span>
                </div>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-1">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    link.active
                      ? "text-primary bg-primary/10"
                      : "text-foreground hover:bg-muted"
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <Button className="ml-2 shadow-md">
                Bolsa Emprego
              </Button>
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 rounded-md hover:bg-muted transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-border bg-card">
            <nav className="container mx-auto px-4 py-4 flex flex-col space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className={`px-4 py-3 rounded-md text-sm font-medium transition-colors ${
                    link.active
                      ? "text-primary bg-primary/10"
                      : "text-foreground hover:bg-muted"
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <Button className="mt-2 w-full">
                Bolsa Emprego
              </Button>
            </nav>
          </div>
        )}
      </header>

      {/* Contact Bar */}
      <div className="bg-primary/5 border-b border-primary/10 py-3">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-center items-center gap-4 md:gap-8 text-sm">
          <span className="text-muted-foreground font-medium">Fale conosco:</span>
          <a
            href="https://wa.me/5511949098371"
            className="flex items-center gap-2 text-primary hover:underline font-semibold"
          >
            <MessageCircle className="w-4 h-4" />
            (11) 94909-8371
          </a>
          <a
            href="mailto:genilsonguerra@aprofar.org.br"
            className="flex items-center gap-2 text-primary hover:underline font-semibold"
          >
            <Mail className="w-4 h-4" />
            genilsonguerra@aprofar.org.br
          </a>
        </div>
      </div>
    </>
  );
}
