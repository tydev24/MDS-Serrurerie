"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, Phone } from "lucide-react"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setIsMenuOpen(false)
    }
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-sm border-b border-primary/20">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div>
              <h1 className="text-2xl font-bold text-white">MDS</h1>
              <p className="text-sm text-primary font-medium">Serrurerie Métallerie</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection("accueil")}
              className="text-white hover:text-primary transition-colors font-medium"
            >
              Accueil
            </button>
            <button
              onClick={() => scrollToSection("services")}
              className="text-white hover:text-primary transition-colors font-medium"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection("apropos")}
              className="text-white hover:text-primary transition-colors font-medium"
            >
              À propos
            </button>
            <button
              onClick={() => scrollToSection("realisations")}
              className="text-white hover:text-primary transition-colors font-medium"
            >
              Réalisations
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="text-white hover:text-primary transition-colors font-medium"
            >
              Contact
            </button>
          </nav>

          <div className="hidden lg:flex items-center space-x-6">
            <a
              href="tel:0608558768"
              className="flex items-center space-x-2 text-primary hover:text-white transition-colors group"
            >
              <Phone className="h-4 w-4 group-hover:scale-110 transition-transform" />
              <span className="font-semibold">06 08 55 87 68</span>
            </a>
            <Button
              onClick={() => scrollToSection("contact")}
              className="bg-primary hover:bg-primary/90 font-semibold px-6 py-2 shadow-lg hover:shadow-xl transition-all"
            >
              Devis gratuit
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-white">
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden mt-6 py-6 border-t border-primary/20">
            <nav className="flex flex-col space-y-6">
              <button
                onClick={() => scrollToSection("accueil")}
                className="text-left text-white hover:text-primary transition-colors font-medium text-lg"
              >
                Accueil
              </button>
              <button
                onClick={() => scrollToSection("services")}
                className="text-left text-white hover:text-primary transition-colors font-medium text-lg"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection("apropos")}
                className="text-left text-white hover:text-primary transition-colors font-medium text-lg"
              >
                À propos
              </button>
              <button
                onClick={() => scrollToSection("realisations")}
                className="text-left text-white hover:text-primary transition-colors font-medium text-lg"
              >
                Réalisations
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="text-left text-white hover:text-primary transition-colors font-medium text-lg"
              >
                Contact
              </button>
              <div className="pt-6 border-t border-primary/20 space-y-4">
                <a href="tel:0608558768" className="flex items-center space-x-3 text-primary">
                  <Phone className="h-5 w-5" />
                  <span className="font-semibold text-lg">06 08 55 87 68</span>
                </a>
                <Button
                  onClick={() => scrollToSection("contact")}
                  className="w-full bg-primary hover:bg-primary/90 font-semibold py-3 text-lg"
                >
                  Devis gratuit
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
