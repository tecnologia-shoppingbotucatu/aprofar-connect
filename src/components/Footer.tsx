import { Facebook, Instagram, Youtube } from "lucide-react";

const quickLinks = [
  { label: "Associe-se", href: "#" },
  { label: "Legislação", href: "#" },
  { label: "Eventos", href: "#" },
  { label: "Contato", href: "#" },
];

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Youtube, href: "#", label: "YouTube" },
];

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground py-12 border-t border-secondary/50">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* About */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-primary-foreground rounded-lg flex items-center justify-center">
                <span className="text-primary font-display font-bold text-lg">A</span>
              </div>
              <span className="font-display font-bold text-xl">APROFAR</span>
            </div>
            <p className="text-secondary-foreground/70 max-w-md">
              A APROFAR é a voz dos proprietários e profissionais de farmácia, lutando pela excelência no atendimento e saúde pública no Estado de São Paulo.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4 uppercase text-xs tracking-widest">Links Rápidos</h4>
            <ul className="space-y-2 text-sm">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-secondary-foreground/70 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-bold mb-4 uppercase text-xs tracking-widest">Siga-nos</h4>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full bg-secondary-foreground/10 flex items-center justify-center hover:bg-primary transition-colors"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-secondary-foreground/20 text-center text-xs text-secondary-foreground/60">
          © {new Date().getFullYear()} APROFAR - Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}
