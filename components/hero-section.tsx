"use client"

import { Button } from "@/components/ui/button"
import { Shield, Clock, MapPin } from "lucide-react"

export function HeroSection() {
  const scrollToContact = () => {
    const element = document.getElementById("contact")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="accueil" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img src="/brushed-steel-metal-texture-dark-industrial-backgr.jpg" alt="Texture métallique" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">MDS Serrurerie Métallerie</h1>
          <p className="text-xl md:text-2xl mb-8 text-primary font-medium">Votre sécurité, notre priorité</p>
          <p className="text-lg md:text-xl mb-12 text-muted-foreground max-w-3xl mx-auto text-pretty">
            Artisan serrurier de confiance à Sauvigney-lès-Gray, Martin Domon intervient pour vos urgences,
            installations et créations métalliques avec un savoir-faire artisanal reconnu.
          </p>

          {/* Features */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="flex flex-col items-center">
              <Shield className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-lg font-semibold mb-2">Sécurité garantie</h3>
              <p className="text-muted-foreground text-center">Installations conformes aux normes de sécurité</p>
            </div>
            <div className="flex flex-col items-center">
              <Clock className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-lg font-semibold mb-2">Intervention rapide</h3>
              <p className="text-muted-foreground text-center">Dépannage d'urgence 7j/7 dans la région</p>
            </div>
            <div className="flex flex-col items-center">
              <MapPin className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-lg font-semibold mb-2">Proximité locale</h3>
              <p className="text-muted-foreground text-center">Basé à Sauvigney-lès-Gray, au service de la région</p>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg"
              onClick={scrollToContact}
            >
              Demander un devis gratuit
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-4 text-lg bg-transparent"
              asChild
            >
              <a href="tel:0608558768">Appeler maintenant</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
