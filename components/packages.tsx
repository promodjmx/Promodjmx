"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Check, X } from "lucide-react"
import Image from "next/image"
import { useState } from "react"

const packages = [
  {
    name: "STARTER BÁSICO",
    price: "$3,500",
    description: "Perfecto para fiestas íntimas",
    image: "/basico.png",
    imageAlt: "Paquete Starter Básico - Equipo de DJ",
    features: [
      "5 horas de DJ en vivo",
      "Sonido profesional",
      "Música de todos los géneros",
      "Equipo de sonido (2 medios) - 125 personas",
      "Iluminación básica",
      "Máquina de humo",
      "Souvenirs mixtos (40 personas)",
      "1 personaje para animación",
    ],
    popular: false,
  },
  {
    name: "FIESTA PRO",
    price: "$4,700",
    description: "La opción más popular",
    image: "/fiesta-pro.png",
    imageAlt: "Paquete Fiesta Pro - Equipo de DJ completo",
    features: [
      "6 horas de DJ en vivo",
      "Sonido profesional",
      "Música de todos los géneros",
      "Equipo de sonido (2 medios, 1 grave) - 175 personas",
      "Iluminación avanzada",
      "Máquina de humo",
      "Souvenirs mixtos (75 personas)",
      "1 personaje para animación",
      "Bailarina o zanquero a elegir",
    ],
    popular: true,
  },
  {
    name: "FIESTA DELUXE",
    price: "$6,000",
    description: "La experiencia completa",
    image: "/fiesta-deluxe.png",
    imageAlt: "Paquete Fiesta Deluxe - Equipo de DJ premium",
    features: [
      "6 horas de DJ en vivo",
      "Sonido profesional",
      "Música de todos los géneros",
      "Equipo de sonido avanzado (2 medios, 2 graves) - 250 personas",
      "Iluminación avanzada",
      "Máquina de humo",
      "Souvenirs mixtos (150 pzs)",
      "2 personajes para animación",
      "1 zanquero",
      "1 bailarina",
      "Pirotecnia",
      "Cañón de papel picado",
    ],
    popular: false,
  },
]

export function Packages() {
  const [selectedPackage, setSelectedPackage] = useState<string | null>(null)
  const [modalImage, setModalImage] = useState<{ src: string; alt: string } | null>(null)

  const handleSelectPackage = (packageName: string) => {
    setSelectedPackage(packageName)
    const message = `Hola! Me interesa el paquete ${packageName}`
    window.open(`https://wa.me/522211213625?text=${encodeURIComponent(message)}`, "_blank")
  }

  return (
    <section className="py-24 relative bg-card/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h2 className="text-4xl md:text-5xl font-black mb-4 text-balance">Paquetes 2026</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Elige el paquete perfecto para tu evento
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {packages.map((pkg, index) => (
            <Card
              key={index}
              className={`relative overflow-hidden transition-all duration-500 hover:scale-105 hover:shadow-2xl animate-in fade-in slide-in-from-bottom-8 ${
                selectedPackage === pkg.name ? "ring-4 ring-primary shadow-2xl shadow-primary/30" : ""
              } ${pkg.popular ? "border-primary border-2 shadow-xl shadow-primary/20" : "border-border"}`}
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {pkg.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-6 py-2 rounded-full text-sm font-bold z-20 shadow-lg animate-pulse">
                  MÁS POPULAR
                </div>
              )}

              <div
                className="relative h-72 bg-muted overflow-hidden cursor-pointer group"
                onClick={() => setModalImage({ src: pkg.image, alt: pkg.imageAlt })}
              >
                <Image
                  src={pkg.image || "/placeholder.svg"}
                  alt={pkg.imageAlt}
                  fill
                  className="object-contain p-4 transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                  <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-bold">
                    Click para ampliar
                  </span>
                </div>
              </div>

              <CardHeader className={`text-center pb-8 ${pkg.popular ? "pt-10" : "pt-8"}`}>
                <h3 className="text-2xl font-black mb-2">{pkg.name}</h3>
                <p className="text-muted-foreground text-sm mb-4">{pkg.description}</p>
                <div className="text-5xl font-black text-primary">{pkg.price}</div>
              </CardHeader>

              <CardContent className="space-y-3">
                {pkg.features.map((feature, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 animate-in fade-in slide-in-from-left-4 duration-500"
                    style={{ animationDelay: `${index * 150 + idx * 50}ms` }}
                  >
                    <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-sm leading-relaxed">{feature}</span>
                  </div>
                ))}
              </CardContent>

              <CardFooter className="pt-6">
                <Button
                  className="w-full font-bold transition-all duration-300 hover:scale-105"
                  variant={pkg.popular ? "default" : "outline"}
                  size="lg"
                  onClick={() => handleSelectPackage(pkg.name)}
                >
                  {selectedPackage === pkg.name ? "Seleccionado ✓" : "Seleccionar Paquete"}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>

      {modalImage && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 animate-in fade-in duration-300"
          onClick={() => setModalImage(null)}
        >
          <button
            className="absolute top-4 right-4 text-white hover:text-primary transition-colors"
            onClick={() => setModalImage(null)}
          >
            <X className="w-8 h-8" />
          </button>
          <div className="relative w-full max-w-5xl h-[80vh] animate-in zoom-in-95 duration-500">
            <Image
              src={modalImage.src || "/placeholder.svg"}
              alt={modalImage.alt}
              fill
              className="object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        </div>
      )}
    </section>
  )
}
