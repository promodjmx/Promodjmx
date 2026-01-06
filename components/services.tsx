import { Music2, Lightbulb, Users, Sparkles } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const services = [
  {
    icon: Music2,
    title: "DJ Profesional",
    description: "Música de todos los géneros con mezclas en vivo que mantendrán a todos bailando",
  },
  {
    icon: Lightbulb,
    title: "Iluminación Espectacular",
    description: "Efectos de luz profesionales y máquina de humo para crear la atmósfera perfecta",
  },
  {
    icon: Users,
    title: "Animación en Vivo",
    description: "Personajes animados, bailarinas y zanqueros para entretenimiento único",
  },
  {
    icon: Sparkles,
    title: "Efectos Especiales",
    description: "Pirotecnia y cañones de papel picado para momentos inolvidables",
  },
]

export function Services() {
  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h2 className="text-4xl md:text-5xl font-black mb-4 text-balance">Diversión Garantizada</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Servicios profesionales para hacer de tu fiesta una experiencia única
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Card
              key={index}
              className="bg-card border-border hover:border-primary/50 transition-all duration-500 hover:scale-105 hover:shadow-xl group animate-in fade-in slide-in-from-bottom-8"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-6">
                <div className="mb-4 w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-all duration-300 group-hover:rotate-6">
                  <service.icon className="w-7 h-7 text-primary transition-transform duration-300 group-hover:scale-110" />
                </div>
                <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
