import { Instagram, Facebook, Mail, Phone } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border bg-background py-12">
      <div className="container mx-auto px-4">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="font-serif text-lg font-medium text-foreground">Cestas & Presentes</h3>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
              Transformando momentos especiais em memórias inesquecíveis através de presentes feitos com carinho.
            </p>
          </div>

          <div>
            <h4 className="font-medium text-foreground">Contato</h4>
            <div className="mt-4 space-y-3">
              <a
                href="tel:+5511999999999"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <Phone className="h-4 w-4" />
                (11) 99999-9999
              </a>
              <a
                href="mailto:contato@cestasepresentes.com.br"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <Mail className="h-4 w-4" />
                contato@cestasepresentes.com.br
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-medium text-foreground">Redes Sociais</h4>
            <div className="mt-4 flex gap-4">
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>© 2025 Cestas & Presentes. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
