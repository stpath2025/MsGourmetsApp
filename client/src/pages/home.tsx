import { useEffect } from "react";
import { Link } from "wouter";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import HeroSection from "@/components/hero-section";
import FeaturedProducts from "@/components/featured-products";
import About from "@/components/about";
import Contact from "@/components/contact";
import CookieBanner from "@/components/cookie-banner";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function Home() {
  useEffect(() => {
    // Smooth scrolling for navigation links
    const handleClick = (e: Event) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'A' && target.getAttribute('href')?.startsWith('#')) {
        e.preventDefault();
        const id = target.getAttribute('href')?.substring(1);
        const element = document.getElementById(id || '');
        if (element) {
          element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <HeroSection />
      
      {/* Quality Promise Section */}
      <section className="py-20 bg-primary/5">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-serif font-bold text-foreground mb-12">Notre Promesse Qualité</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-primary/10 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-clock text-primary text-2xl"></i>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">Fraîcheur Quotidienne</h3>
                <p className="text-muted-foreground">Tous nos cookies sont préparés chaque jour dans notre atelier de Valenciennes</p>
              </div>
              
              <div className="text-center">
                <div className="bg-primary/10 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-leaf text-primary text-2xl"></i>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">Ingrédients Premium</h3>
                <p className="text-muted-foreground">Beurre de Bretagne, œufs frais, sans sucres raffinés pour une qualité exceptionnelle</p>
              </div>
              
              <div className="text-center">
                <div className="bg-primary/10 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-truck text-primary text-2xl"></i>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">Livraison 24h</h3>
                <p className="text-muted-foreground">Commandez avant 18h pour une livraison le lendemain dans la région valenciennoise</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <FeaturedProducts />

      {/* Categories Preview */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-foreground mb-4">Découvrez Nos Catégories</h2>
            <p className="text-muted-foreground text-lg">Des créations artisanales pour tous les goûts</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="group cursor-pointer transition-all duration-300 hover:shadow-xl hover:scale-105">
              <CardContent className="p-6 text-center">
                <div className="text-4xl mb-4">🍪</div>
                <h3 className="text-xl font-serif font-semibold text-foreground mb-2">Le Cookie du Moment</h3>
                <p className="text-muted-foreground mb-4">Notre création quotidienne unique</p>
                <Link href="/shop">
                  <Button variant="outline" className="w-full" data-testid="button-view-category-moment">
                    Découvrir
                  </Button>
                </Link>
              </CardContent>
            </Card>
            
            <Card className="group cursor-pointer transition-all duration-300 hover:shadow-xl hover:scale-105">
              <CardContent className="p-6 text-center">
                <div className="text-4xl mb-4">🥜</div>
                <h3 className="text-xl font-serif font-semibold text-foreground mb-2">Cookies Fourrés</h3>
                <p className="text-muted-foreground mb-4">Onctueux et généreux en garniture</p>
                <Link href="/shop">
                  <Button variant="outline" className="w-full" data-testid="button-view-category-fourres">
                    Découvrir
                  </Button>
                </Link>
              </CardContent>
            </Card>
            
            <Card className="group cursor-pointer transition-all duration-300 hover:shadow-xl hover:scale-105">
              <CardContent className="p-6 text-center">
                <div className="text-4xl mb-4">✨</div>
                <h3 className="text-xl font-serif font-semibold text-foreground mb-2">Cookies Gourmets</h3>
                <p className="text-muted-foreground mb-4">Nos recettes d'exception</p>
                <Link href="/shop">
                  <Button variant="outline" className="w-full" data-testid="button-view-category-gourmets">
                    Découvrir
                  </Button>
                </Link>
              </CardContent>
            </Card>
            
            <Card className="group cursor-pointer transition-all duration-300 hover:shadow-xl hover:scale-105">
              <CardContent className="p-6 text-center">
                <div className="text-4xl mb-4">🍕</div>
                <h3 className="text-xl font-serif font-semibold text-foreground mb-2">Cookies Pizzas</h3>
                <p className="text-muted-foreground mb-4">Format familial pour 8 personnes</p>
                <Link href="/shop">
                  <Button variant="outline" className="w-full" data-testid="button-view-category-pizzas">
                    Découvrir
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
          
          <div className="text-center mt-12">
            <Link href="/shop">
              <Button size="lg" className="px-8 py-4" data-testid="button-shop-all">
                <i className="fas fa-cookie-bite mr-2"></i>
                Voir Toute la Boutique
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <About />

      {/* Contact Section */}
      <Contact />

      <Footer />
      <CookieBanner />
    </div>
  );
}
