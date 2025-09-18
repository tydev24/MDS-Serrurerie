import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Key, Shield, Wrench, Clock } from "lucide-react"

export function ServicesSection() {
  const services = [
    {
      icon: Key,
      title: "Dépannage Serrurerie",
      description:
        "Ouverture de porte, clés cassées, serrures bloquées. Intervention rapide 7j/7 pour tous vos problèmes de serrurerie.",
      features: [
        "Ouverture de porte sans casse",
        "Remplacement de serrures",
        "Extraction de clés cassées",
        "Urgences 24h/24",
      ],
    },
    {
      icon: Shield,
      title: "Sécurité & Protection",
      description:
        "Installation et réparation de serrures de sécurité, portes blindées et systèmes de protection avancés.",
      features: ["Serrures multipoints", "Portes blindées", "Cylindres de sécurité", "Systèmes anti-effraction"],
    },
    {
      icon: Wrench,
      title: "Métallerie & Fabrication",
      description:
        "Création sur mesure de structures métalliques : portails, grilles, garde-corps et aménagements personnalisés.",
      features: ["Portails automatiques", "Grilles de protection", "Garde-corps design", "Structures sur mesure"],
    },
    {
      icon: Clock,
      title: "Maintenance & Réparation",
      description: "Entretien régulier et réparation de vos installations existantes pour garantir leur longévité.",
      features: ["Maintenance préventive", "Réparation de mécanismes", "Mise aux normes", "Conseils personnalisés"],
    },
  ]

  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Nos Services</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Une gamme complète de services en serrurerie et métallerie pour répondre à tous vos besoins de sécurité et
            d'aménagement.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="h-full hover:shadow-lg transition-shadow">
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-full w-fit">
                  <service.icon className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-xl mb-2">{service.title}</CardTitle>
                <CardDescription className="text-pretty">{service.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm">
                      <div className="w-2 h-2 bg-primary rounded-full mr-3 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
