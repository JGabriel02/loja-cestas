import { Heart, Gift, Sparkles } from "lucide-react"

export function About() {
  return (
    <section id="sobre" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-serif text-3xl font-normal text-foreground md:text-5xl text-balance">
            Feito com carinho, entregue com amor
          </h2>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            Criamos cestas de presentes personalizadas que transformam ocasiões especiais em momentos
            memoráveis. Cada cesta é montada artesanalmente com produtos premium cuidadosamente selecionados.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          <div className="flex flex-col items-center text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/10">
              <Heart className="h-8 w-8 text-accent" />
            </div>
            <h3 className="mt-4 font-serif text-xl font-medium text-foreground">Feito à Mão</h3>
            <p className="mt-2 text-muted-foreground leading-relaxed">
              Cada cesta é montada com atenção aos detalhes e muito carinho
            </p>
          </div>

          <div className="flex flex-col items-center text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/10">
              <Sparkles className="h-8 w-8 text-accent" />
            </div>
            <h3 className="mt-4 font-serif text-xl font-medium text-foreground">Produtos Premium</h3>
            <p className="mt-2 text-muted-foreground leading-relaxed">
              Selecionamos apenas produtos de alta qualidade e procedência
            </p>
          </div>

          <div className="flex flex-col items-center text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/10">
              <Gift className="h-8 w-8 text-accent" />
            </div>
            <h3 className="mt-4 font-serif text-xl font-medium text-foreground">Personalização</h3>
            <p className="mt-2 text-muted-foreground leading-relaxed">
              Adaptamos cada cesta às suas necessidades e preferências
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
