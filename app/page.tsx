import { Navigation } from "@/components/navigation"
import { Hero } from "@/components/hero"
import { Services } from "@/components/services"
import { Packages } from "@/components/packages"
import { CTA } from "@/components/cta"

export default function Page() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <div id="hero">
        <Hero />
      </div>
      <div id="services">
        <Services />
      </div>
      <div id="packages">
        <Packages />
      </div>
      <div id="contact">
        <CTA />
      </div>
    </main>
  )
}
