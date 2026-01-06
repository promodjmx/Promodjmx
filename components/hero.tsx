"use client"

import { Button } from "@/components/ui/button"
import { Music, Sparkles } from "lucide-react"

export function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    element?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover">
        <source src="/hero.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-black/60" />

      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,180,220,0.15),transparent_50%)] animate-pulse" />

      <div className="relative z-10 container mx-auto px-4 py-20 text-center animate-in fade-in slide-in-from-bottom-8 duration-1000">
        <h1 className="text-6xl md:text-8xl font-black mb-6 bg-gradient-to-r from-white via-primary to-white bg-clip-text text-transparent animate-in zoom-in-95 duration-1000">
          PROMO DJ
        </h1>

        <div
          className="flex items-center justify-center gap-2 mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700"
          style={{ animationDelay: "200ms" }}
        >
          <Music className="w-8 h-8 text-primary animate-pulse" />
          <span className="text-muted-foreground uppercase tracking-widest text-sm font-mono">
            Más de 7 años de experiencia
          </span>
        </div>

        <p
          className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto text-pretty leading-relaxed animate-in fade-in slide-in-from-bottom-4 duration-700"
          style={{ animationDelay: "400ms" }}
        >
          Lleva tu evento al siguiente nivel con los mejores hits, animación en vivo, luces espectaculares y
          entretenimiento profesional
        </p>

        <div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-in fade-in slide-in-from-bottom-4 duration-700"
          style={{ animationDelay: "600ms" }}
        >
          <Button
            size="lg"
            className="text-lg px-8 py-6 font-bold group transition-all duration-300 hover:scale-105"
            onClick={() => scrollToSection("services")}
          >
            <Sparkles className="mr-2 h-5 w-5 group-hover:rotate-12 transition-transform" />
            Explorar Servicios
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="text-lg px-8 py-6 font-bold bg-transparent transition-all duration-300 hover:scale-105"
            onClick={() => scrollToSection("packages")}
          >
            Ver Paquetes
          </Button>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />
    </section>
  )
}
