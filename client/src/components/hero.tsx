import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section id="accueil" className="pt-24 pb-16 hero-gradient">
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Main Logo */}
          <div className="w-32 h-32 bg-card rounded-full flex items-center justify-center shadow-xl mx-auto mb-8 border-4 border-primary/20">
            <span className="font-script text-6xl font-bold text-primary">MS</span>
          </div>
          
          {/* Welcome Message */}
          <h1 className="font-serif text-4xl md:text-6xl font-bold text-foreground mb-6">
            Bienvenue chez <span className="text-primary">MS Gourmets</span> !
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            Ici tu trouveras de délicieux cookies... Bien plus qu'un Cookie... une véritable expérience gustative artisanale.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              size="lg"
              className="px-8 py-4 text-lg shadow-lg"
              data-testid="button-discover-cookies"
            >
              <span className="mr-2">🍪</span>
              Découvrir nos cookies
            </Button>
            <Button 
              variant="outline"
              size="lg"
              className="px-8 py-4 text-lg border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              data-testid="button-learn-more"
            >
              En savoir plus
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
