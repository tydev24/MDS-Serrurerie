import { Phone, Mail, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-black text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">MDS Serrurerie Métallerie</h3>
            <p className="text-muted-foreground mb-4 text-pretty">
              Votre artisan serrurier de confiance à Sauvigney-lès-Gray. Intervention rapide, travail soigné, devis
              gratuit.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-primary" />
                <span>06 08 55 87 68</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-primary" />
                <span>martindomon@icloud.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-primary" />
                <span>Sauvigney-lès-Gray, 70100</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Nos Services</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Dépannage serrurerie</li>
              <li>Installation serrures sécurité</li>
              <li>Portes blindées</li>
              <li>Métallerie sur mesure</li>
              <li>Portails automatiques</li>
              <li>Grilles de protection</li>
            </ul>
          </div>

          {/* Zone d'intervention */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Zone d'intervention</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Sauvigney-lès-Gray</li>
              <li>Gray et environs</li>
              <li>Haute-Saône (70)</li>
              <li>Rayon de 30km</li>
              <li className="text-primary font-medium">Urgences 24h/7j</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary/20 mt-8 pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            © 2024 MDS Serrurerie Métallerie - Martin Domon. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  )
}
