import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";

export default function About() {
  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-primary/10 to-secondary/10">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-serif font-bold text-foreground mb-6" data-testid="text-about-title">
              Notre Histoire
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              L'aventure MS Gourmets : de la passion à l'excellence artisanale
            </p>
          </div>
        </div>
      </section>

      {/* Main Story Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                  alt="Notre atelier MS Gourmets" 
                  className="w-full h-96 object-cover rounded-2xl shadow-xl"
                  data-testid="img-about-main"
                />
                <div className="absolute inset-0 bg-primary/10 rounded-2xl"></div>
              </div>
              <div>
                <h2 className="text-3xl font-serif font-bold text-foreground mb-6">
                  La Naissance d'une Passion
                </h2>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  MS Gourmets est né en 2023 de la rencontre entre Marie et Sophie, deux passionnées 
                  de pâtisserie qui partageaient la même vision : créer des cookies d'exception qui 
                  révolutionneraient l'art de la gourmandise en France.
                </p>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Installées dans le cœur historique de Valenciennes, nous avons transformé un ancien 
                  atelier en laboratoire de création culinaire, où chaque recette est pensée, testée 
                  et perfectionnée avec un souci du détail obsessionnel.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Notre philosophie est simple : utiliser uniquement les meilleurs ingrédients, 
                  respecter les techniques artisanales traditionnelles tout en apportant une touche 
                  d'innovation qui fait la signature unique de MS Gourmets.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1">
                <h2 className="text-3xl font-serif font-bold text-foreground mb-6">
                  Notre Engagement Artisanal
                </h2>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Chaque cookie MS Gourmets est façonné à la main dans notre atelier valenciennois. 
                  Nous privilégions les circuits courts et travaillons avec des producteurs locaux 
                  pour sourcer nos ingrédients premium : beurre de Bretagne, œufs frais de nos 
                  partenaires régionaux, chocolat d'exception.
                </p>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Notre méthode de production respecte des temps de repos et de maturation qui 
                  permettent aux saveurs de se développer pleinement. C'est ce qui donne à nos 
                  cookies cette texture unique et ces arômes profonds que nos clients apprécient tant.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4">
                    <div className="text-3xl font-bold text-primary mb-2">100%</div>
                    <p className="text-sm text-muted-foreground">Artisanal</p>
                  </div>
                  <div className="text-center p-4">
                    <div className="text-3xl font-bold text-primary mb-2">0</div>
                    <p className="text-sm text-muted-foreground">Conservateur</p>
                  </div>
                </div>
              </div>
              <div className="order-1 lg:order-2 relative">
                <img 
                  src="https://images.unsplash.com/photo-1559181567-c3190ca9959b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                  alt="Ingrédients premium MS Gourmets" 
                  className="w-full h-96 object-cover rounded-2xl shadow-xl"
                  data-testid="img-about-ingredients"
                />
                <div className="absolute inset-0 bg-primary/10 rounded-2xl"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-foreground mb-6">Nos Valeurs</h2>
            <p className="text-muted-foreground text-lg">
              Ce qui guide chaque décision chez MS Gourmets
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <i className="fas fa-heart text-2xl text-primary"></i>
                </div>
                <h3 className="text-xl font-serif font-semibold mb-4">Passion</h3>
                <p className="text-muted-foreground">
                  Chaque cookie est créé avec amour et dévouement. Notre passion se ressent 
                  dans chaque bouchée.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <i className="fas fa-leaf text-2xl text-primary"></i>
                </div>
                <h3 className="text-xl font-serif font-semibold mb-4">Qualité</h3>
                <p className="text-muted-foreground">
                  Nous sélectionnons uniquement les meilleurs ingrédients et respectons 
                  les techniques artisanales traditionnelles.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <i className="fas fa-users text-2xl text-primary"></i>
                </div>
                <h3 className="text-xl font-serif font-semibold mb-4">Proximité</h3>
                <p className="text-muted-foreground">
                  Nous privilégions les circuits courts et entretenons des relations 
                  durables avec nos clients et partenaires.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-foreground mb-6">L'Équipe</h2>
            <p className="text-muted-foreground text-lg">
              Les artisanes derrière vos cookies préférés
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            <Card>
              <CardContent className="p-8 text-center">
                <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <i className="fas fa-user text-3xl text-primary"></i>
                </div>
                <h3 className="text-xl font-serif font-semibold mb-2">Marie</h3>
                <p className="text-primary font-medium mb-4">Co-fondatrice & Chef Pâtissière</p>
                <p className="text-muted-foreground">
                  Diplômée de l'École Ferrandi, Marie apporte son expertise technique et sa 
                  créativité débordante pour imaginer nos recettes signatures.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8 text-center">
                <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <i className="fas fa-user text-3xl text-primary"></i>
                </div>
                <h3 className="text-xl font-serif font-semibold mb-2">Sophie</h3>
                <p className="text-primary font-medium mb-4">Co-fondatrice & Responsable Qualité</p>
                <p className="text-muted-foreground">
                  Passionnée par l'excellence, Sophie veille à ce que chaque cookie respecte 
                  nos standards de qualité les plus exigeants.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-serif font-bold text-foreground mb-6">
              Rejoignez l'Aventure MS Gourmets
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Découvrez nos créations artisanales et laissez-vous séduire par l'exception française du cookie
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/shop">
                <Button size="lg" data-testid="button-about-shop">
                  <i className="fas fa-shopping-bag mr-2"></i>
                  Découvrir nos Cookies
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline" size="lg" data-testid="button-about-contact">
                  <i className="fas fa-envelope mr-2"></i>
                  Nous Contacter
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}