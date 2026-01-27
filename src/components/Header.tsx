import { useState } from "react";
import { Menu, X, MessageCircle, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "react-router-dom";

const navLinks = [
  { label: "Início", href: "/" },
  { label: "Sobre", href: "/sobre" },
  { label: "Serviços", href: "/servicos" },
  { label: "Associação", href: "/associacao" },
  { label: "Jornal", href: "/jornal" },
  { label: "Notícias", href: "/noticias" },
  { label: "Parcerias", href: "/parcerias" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <>
      <header className="sticky top-0 z-50 glass-nav border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center">
              <img
                src="https://res.cloudinary.com/do4yne8px/image/upload/v1769534008/WhatsApp_Image_2026-01-27_at_10.13.05_kcdewb.jpg"
                alt="APROFAR Logo"
                className="h-12 md:h-16 w-auto object-contain"
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-1">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.href}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    location.pathname === link.href
                      ? "text-primary bg-primary/10"
                      : "text-foreground hover:bg-muted"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link to="/bolsa-emprego">
                <Button className="ml-2 shadow-md">
                  Bolsa Emprego
                </Button>
              </Link>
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
                <Link
                  key={link.label}
                  to={link.href}
                  className={`px-4 py-3 rounded-md text-sm font-medium transition-colors ${
                    location.pathname === link.href
                      ? "text-primary bg-primary/10"
                      : "text-foreground hover:bg-muted"
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Link to="/bolsa-emprego" onClick={() => setMobileMenuOpen(false)}>
                <Button className="mt-2 w-full">
                  Bolsa Emprego
                </Button>
              </Link>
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
