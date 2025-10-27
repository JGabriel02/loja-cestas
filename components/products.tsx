"use client"

import type { Product } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { useCart } from "@/contexts/cart-context"
import { ShoppingCart } from "lucide-react"

const products: Product[] = [
  {
    id: "1",
    name: "Cesta Café da Manhã",
    description: "Pães artesanais, geleias, café especial, queijos e frios selecionados",
    price: 89.9,
    image: "/breakfast-basket-with-bread-coffee-jam.jpg",
    category: "Café da Manhã",
  },
  {
    id: "2",
    name: "Cesta Gourmet",
    description: "Vinhos, queijos importados, chocolates finos e petiscos premium",
    price: 159.9,
    image: "/gourmet-gift-basket-with-wine-cheese.jpg",
    category: "Gourmet",
  },
  {
    id: "3",
    name: "Cesta Chocolate",
    description: "Seleção especial de chocolates artesanais e importados",
    price: 79.9,
    image: "/chocolate-gift-basket-assorted-chocolates.jpg",
    category: "Doces",
  },
  {
    id: "4",
    name: "Cesta Bebê",
    description: "Produtos delicados para recém-nascidos, fraldas, roupinhas e brinquedos",
    price: 129.9,
    image: "/baby-gift-basket-with-clothes-toys.jpg",
    category: "Bebê",
  },
  {
    id: "5",
    name: "Cesta Spa",
    description: "Produtos de beleza, aromaterapia e relaxamento",
    price: 119.9,
    image: "/spa-gift-basket-with-candles-bath-products.jpg",
    category: "Bem-estar",
  },
  {
    id: "6",
    name: "Cesta Corporativa",
    description: "Ideal para presentear clientes e parceiros de negócios",
    price: 199.9,
    image: "/corporate-gift-basket-elegant-professional.jpg",
    category: "Corporativo",
  },
]

export function Products() {
  const { addItem } = useCart()

  return (
    <section id="produtos" className="bg-secondary py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-serif text-3xl font-normal text-foreground md:text-5xl text-balance">
            Nossas Cestas Especiais
          </h2>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            Escolha a cesta perfeita para cada ocasião
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <Card key={product.id} className="overflow-hidden border-border bg-card">
              <div className="aspect-square overflow-hidden">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="h-full w-full object-cover transition-transform hover:scale-105"
                />
              </div>
              <CardContent className="p-6">
                <Badge variant="secondary" className="mb-3 bg-accent/10 text-accent hover:bg-accent/20">
                  {product.category}
                </Badge>
                <h3 className="font-serif text-xl font-medium text-card-foreground">{product.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{product.description}</p>
                <div className="mt-4 font-serif text-2xl font-medium text-card-foreground">
                  R$ {product.price.toFixed(2)}
                </div>
              </CardContent>
              <CardFooter className="p-6 pt-0">
                <Button
                  onClick={() => addItem(product)}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  <ShoppingCart className="mr-2 h-4 w-4" />
                  Adicionar ao Carrinho
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
