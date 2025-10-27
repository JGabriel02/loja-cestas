"use client"

import { ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/contexts/cart-context"
import { useState } from "react"
import { Cart } from "./cart"

export function Header() {
  const { itemCount } = useCart()
  const [isCartOpen, setIsCartOpen] = useState(false)

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto grid h-16 items-center grid-cols-3 px-4">
          <div className="flex items-center gap-2">
            <img
              src="/Logo - Dois Laços.jpg"
              alt="Dois Laços Cestas & Presentes"
              className="h-8 w-8 rounded-sm object-cover"
            />
            <h1 className="font-serif text-xl font-semibold text-foreground">Dois Laços</h1>
          </div>

          <nav className="hidden md:flex items-center gap-6 justify-center">
            <a href="#inicio" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Início
            </a>
            <a href="#sobre" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Sobre
            </a>
            <a href="#produtos" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Produtos
            </a>
          </nav>

          <div className="flex justify-end">
            <Button variant="outline" size="icon" className="relative bg-transparent" onClick={() => setIsCartOpen(true)}>
              <ShoppingCart className="h-5 w-5" />
              {itemCount > 0 && (
                <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-xs font-medium text-accent-foreground">
                  {itemCount}
                </span>
              )}
            </Button>
          </div>
        </div>
      </header>

      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  )
}
