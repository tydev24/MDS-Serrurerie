import { Card, CardContent } from "@/components/ui/card"
import { Award, Users, Clock, MapPin } from "lucide-react"

export function AboutSection() {
  const stats = [
    { icon: Award, label: "Années d'expérience", value: "15+" },
    { icon: Users, label: "Clients satisfaits", value: "500+" },
    { icon: Clock, label: "Interventions d'urgence", value: "24h/7j" },
    { icon: MapPin, label: "Zone d'intervention", value: "30km" },
  ]

  return (
    <section id="apropos" className="py-20">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">À propos de MDS</h2>
            <div className="space-y-6 text-lg text-muted-foreground">
              <p className="text-pretty">
                Avec une solide expérience dans le domaine de la serrurerie et de la métallerie,
                <strong className="text-foreground"> Martin Domon</strong> met son savoir-faire artisanal au service de
                votre sécurité et de vos projets métalliques.
              </p>
              <p className="text-pretty">
                Basé à <strong className="text-foreground">Sauvigney-lès-Gray</strong>, notre entreprise familiale
                privilégie la qualité, la réactivité et la proximité avec nos clients. Nous intervenons rapidement dans
                toute la région pour vos urgences et vos projets sur mesure.
              </p>
              <p className="text-pretty">
                Notre engagement : vous offrir des solutions durables et sécurisées, en alliant techniques
                traditionnelles et innovations modernes pour répondre à tous vos besoins en matière de serrurerie et de
                métallerie.
              </p>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <img
              src="/professional-locksmith-artisan-working-on-metal-do.jpg"
              alt="Martin Domon - Artisan serrurier"
              className="rounded-lg shadow-lg w-full h-[500px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-lg" />
          </div>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6 mt-16">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center">
              <CardContent className="pt-6">
                <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-full w-fit">
                  <stat.icon className="h-8 w-8 text-primary" />
                </div>
                <div className="text-2xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
