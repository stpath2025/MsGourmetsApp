import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function HeroSection() {
  return (
    <section className="relative min-h-[70vh] lg:min-h-[80vh] flex items-center cookie-texture">
      {/* Hero background image with warm cookies */}
      <div 
        className="absolute inset-0 z-0 opacity-30"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1499636136210-6f4ee915583e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground mb-6 leading-tight" data-testid="text-hero-title">
            Bienvenue chez <span className="text-primary">MS Gourmets</span> !
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground mb-8 max-w-4xl mx-auto leading-relaxed px-4" data-testid="text-hero-subtitle">
            Ici tu trouveras de délicieux cookies... Bien plus qu'un Cookie... une véritable pâtisserie !
            Préparé fraîchement sans sucres raffinés avec des ingrédients de qualité ! 
            Tous nos pralinés, nos pâtes à tartiner et nos caramels sont faits maison.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/shop">
              <Button size="lg" className="px-8 py-4 text-lg transform hover:scale-105 transition-all" data-testid="button-order-now">
                <i className="fas fa-cookie-bite mr-2"></i>
                Commander Maintenant
              </Button>
            </Link>
            <Link href="/shop">
              <Button variant="outline" size="lg" className="px-8 py-4 text-lg transition-all" data-testid="button-discover-flavors">
                Découvrir nos Saveurs
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
