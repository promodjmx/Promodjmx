"use client"

import { Button } from "@/components/ui/button"
import { MessageCircle, Sparkles } from "lucide-react"

export function CTA() {
  const handleWhatsAppClick = () => {
    const message = "Hola! Me gustaría obtener una cotización personalizada para mi evento"
    window.open(`https://wa.me/522211213625?text=${encodeURIComponent(message)}`, "_blank")
  }

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-secondary/20" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(0,180,220,0.15),transparent_50%)] animate-pulse" />

      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-700">
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-2 mb-6 animate-in fade-in zoom-in-95 duration-500">
            <Sparkles className="w-4 h-4 text-primary animate-pulse" />
            <span className="text-sm font-bold text-primary">Cotización Personalizada</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-black mb-6 text-balance animate-in fade-in slide-in-from-bottom-4 duration-700">
            ¿Tienes un presupuesto diferente?
          </h2>

          <p
            className="text-xl text-muted-foreground mb-10 text-pretty leading-relaxed animate-in fade-in slide-in-from-bottom-4 duration-700"
            style={{ animationDelay: "200ms" }}
          >
            Personaliza tu paquete añadiendo o quitando servicios. Obtén una cotización directamente por WhatsApp.
          </p>

          <div className="animate-in fade-in zoom-in-95 duration-700" style={{ animationDelay: "400ms" }}>
            <Button
              size="lg"
              className="text-lg px-10 py-7 font-bold group transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-primary/30"
              onClick={handleWhatsAppClick}
            >
              <MessageCircle className="mr-2 h-6 w-6 group-hover:scale-110 transition-transform" />
              Contactar por WhatsApp
            </Button>
          </div>

          <div
            className="mt-12 pt-12 border-t border-border animate-in fade-in duration-700"
            style={{ animationDelay: "600ms" }}
          >
            <p className="text-muted-foreground text-sm">
              © 2026 Promo DJ. Más de 7 años creando momentos inolvidables.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
