"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState("all")

  const categories = [
    { id: "all", label: "Toutes" },
    { id: "serrurerie", label: "Serrurerie" },
    { id: "metallerie", label: "Métallerie" },
    { id: "securite", label: "Sécurité" },
  ]

  const projects = [
    {
      id: 1,
      category: "serrurerie",
      title: "Installation serrure multipoints",
      description: "Serrure de sécurité 5 points sur porte d'entrée",
      image: "/high-security-multipoint-door-lock-installation-pr.jpg",
    },
    {
      id: 2,
      category: "metallerie",
      title: "Portail en acier sur mesure",
      description: "Portail coulissant automatique avec finition acier brossé",
      image: "/custom-steel-sliding-gate-automatic-brushed-steel-.jpg",
    },
    {
      id: 3,
      category: "securite",
      title: "Porte blindée A2P",
      description: "Installation porte blindée certifiée avec serrure 7 points",
      image: "/a2p-certified-armored-security-door-installation-7.jpg",
    },
    {
      id: 4,
      category: "metallerie",
      title: "Garde-corps design",
      description: "Garde-corps moderne en acier inoxydable pour terrasse",
      image: "/modern-stainless-steel-railing-design-terrace-balc.jpg",
    },
    {
      id: 5,
      category: "serrurerie",
      title: "Dépannage d'urgence",
      description: "Ouverture de porte sans casse et remplacement serrure",
      image: "/emergency-locksmith-door-opening-lock-replacement-.jpg",
    },
    {
      id: 6,
      category: "metallerie",
      title: "Grilles de protection",
      description: "Grilles décoratives pour fenêtres avec motifs personnalisés",
      image: "/decorative-window-security-grilles-custom-patterns.jpg",
    },
  ]

  const filteredProjects =
    selectedCategory === "all" ? projects : projects.filter((project) => project.category === selectedCategory)

  return (
    <section id="realisations" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Nos Réalisations</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Découvrez quelques-unes de nos réalisations récentes en serrurerie et métallerie, témoignages de notre
            savoir-faire et de notre attention aux détails.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? "default" : "outline"}
              onClick={() => setSelectedCategory(category.id)}
              className={selectedCategory === category.id ? "bg-primary hover:bg-primary/90" : ""}
            >
              {category.label}
            </Button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <Card key={project.id} className="overflow-hidden hover:shadow-lg transition-shadow group">
              <div className="relative overflow-hidden">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                <p className="text-muted-foreground text-pretty">{project.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
