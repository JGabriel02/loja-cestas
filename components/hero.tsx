export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-secondary py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="font-serif text-4xl font-normal leading-tight text-foreground md:text-6xl lg:text-7xl text-balance">
            Presentes especiais para momentos inesquecíveis
          </h2>
          <p className="mt-6 text-lg text-muted-foreground md:text-xl leading-relaxed">
            Cestas artesanais cuidadosamente preparadas com produtos selecionados para surpreender quem você ama.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#produtos"
              className="inline-flex h-11 items-center justify-center rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              Ver Cestas
            </a>
            <a
              href="#sobre"
              className="inline-flex h-11 items-center justify-center rounded-md border border-border bg-background px-8 text-sm font-medium text-foreground hover:bg-muted transition-colors"
            >
              Saiba Mais
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
