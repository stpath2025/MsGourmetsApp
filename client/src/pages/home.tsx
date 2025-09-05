import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import HeroSection from "@/components/hero-section";
import ProductCard from "@/components/product/product-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { useEffect } from "react";
import type { Product, Category } from "@shared/schema";

export default function Home() {
  const { toast } = useToast();
  
  // Initialize data on first load
  useQuery({
    queryKey: ["/api/init-data"],
    queryFn: async () => {
      const response = await fetch("/api/init-data", { method: "POST" });
      return response.json();
    },
  });

  const { data: featuredProduct, isLoading: featuredLoading } = useQuery<Product>({
    queryKey: ["/api/products/featured"],
  });

  const { data: categories = [], isLoading: categoriesLoading } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  const getCategoryImage = (slug: string) => {
    switch (slug) {
      case 'cookies-gourmets':
        return '/api/assets/Screenshot_2025-08-26-14-45-37-322_com.google.android.apps.messaging_1757042755220.jpg';
      case 'cookies-fourres':
        return '/api/assets/Screenshot_2025-08-26-14-44-47-935_com.google.android.apps.messaging_1757042755508.jpg';
      case 'cookies-pizzas':
        return '/api/assets/Screenshot_2025-08-26-14-45-18-951_com.google.android.apps.messaging_1757042755333.jpg';
      case 'cookie-moment':
        return '/api/assets/Screenshot_2025-08-26-14-44-52-207_com.google.android.apps.messaging_1757042755479.jpg';
      default:
        return '/api/assets/Screenshot_2025-08-26-14-44-52-207_com.google.android.apps.messaging_1757042755479.jpg';
    }
  };

  return (
    <div className="min-h-screen">
      <Header />
      
      <HeroSection />
      
      {/* Introduction Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-serif font-bold text-foreground mb-6">
              Bienvenue chez MS Gourmets
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Ici tu trouveras de délicieux cookies... Bien plus qu'un Cookie... une véritable pâtisserie !
              Préparé fraîchement sans sucres raffinés avec des ingrédients de qualité ! 
              Tous nos pralinés, nos pâtes à tartiner et nos caramels sont faits maison.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-cookie-bite text-2xl text-primary"></i>
                </div>
                <h3 className="font-serif font-semibold text-lg mb-2">Artisanal</h3>
                <p className="text-muted-foreground text-sm">Fait main avec passion</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-leaf text-2xl text-primary"></i>
                </div>
                <h3 className="font-serif font-semibold text-lg mb-2">Ingrédients Premium</h3>
                <p className="text-muted-foreground text-sm">Sélectionnés avec soin</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-heart text-2xl text-primary"></i>
                </div>
                <h3 className="font-serif font-semibold text-lg mb-2">Avec Amour</h3>
                <p className="text-muted-foreground text-sm">Chaque cookie est unique</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Featured Product Section */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-foreground mb-4">Le Cookie du Moment</h2>
            <p className="text-muted-foreground text-lg">Notre création spéciale, mise à jour quotidiennement</p>
          </div>
          
          {featuredLoading ? (
            <div className="max-w-4xl mx-auto">
              <div className="bg-background rounded-2xl overflow-hidden shadow-xl animate-pulse">
                <div className="md:flex">
                  <div className="md:w-1/2 bg-muted h-80"></div>
                  <div className="md:w-1/2 p-8">
                    <div className="h-8 bg-muted rounded mb-4"></div>
                    <div className="h-4 bg-muted rounded mb-6"></div>
                    <div className="h-6 bg-muted rounded mb-6 w-20"></div>
                    <div className="h-12 bg-muted rounded"></div>
                  </div>
                </div>
              </div>
            </div>
          ) : featuredProduct ? (
            <div className="max-w-4xl mx-auto">
              <div className="bg-background rounded-2xl overflow-hidden shadow-xl">
                <div className="md:flex">
                  <div className="md:w-1/2">
                    <img 
                      src={featuredProduct.imageUrl} 
                      alt={featuredProduct.name} 
                      className="w-full h-80 md:h-full object-cover"
                      data-testid="img-featured-product"
                    />
                  </div>
                  <div className="md:w-1/2 p-8 flex flex-col justify-center">
                    <h3 className="text-3xl font-serif font-bold text-foreground mb-4" data-testid="text-featured-name">
                      {featuredProduct.name}
                    </h3>
                    <p className="text-muted-foreground mb-6" data-testid="text-featured-description">
                      {featuredProduct.description}
                    </p>
                    
                    <div className="flex items-center justify-between mb-6">
                      <span className="text-3xl font-bold text-primary" data-testid="text-featured-price">
                        {parseFloat(featuredProduct.price).toFixed(2)} €
                      </span>
                      {featuredProduct.allergens && featuredProduct.allergens.length > 0 && (
                        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                          <i className="fas fa-exclamation-triangle"></i>
                          <span data-testid="text-featured-allergens">
                            {featuredProduct.allergens.join(", ")}
                          </span>
                        </div>
                      )}
                    </div>
                    
                    <ProductCard product={featuredProduct} showImage={false} />
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center text-muted-foreground">
              <p>Aucun cookie du moment disponible</p>
            </div>
          )}
        </div>
      </section>
      
      {/* Categories Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-foreground mb-4">Notre Boutique</h2>
            <p className="text-muted-foreground text-lg sm:text-xl max-w-2xl mx-auto">Découvrez nos délicieuses créations artisanales</p>
          </div>
          
          {categoriesLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="bg-muted rounded-2xl h-48 mb-4"></div>
                  <div className="h-6 bg-muted rounded mb-2"></div>
                  <div className="h-4 bg-muted rounded"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {categories.map((category: Category) => (
                <Link key={category.id} href={`/shop?category=${category.slug}`}>
                  <Card className="group cursor-pointer transition-all duration-300 hover:shadow-xl hover:scale-105 overflow-hidden">
                    <div className="relative h-48 sm:h-56 lg:h-64 overflow-hidden">
                      <img 
                        src={getCategoryImage(category.slug)} 
                        alt={category.name}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                        data-testid={`img-category-${category.slug}`}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                      <div className="absolute bottom-4 left-4 right-4 text-white">
                        <h3 className="text-xl sm:text-2xl font-serif font-bold mb-2" data-testid={`text-category-${category.slug}`}>
                          {category.name}
                        </h3>
                      </div>
                    </div>
                    <CardContent className="p-4 sm:p-6">
                      <p className="text-muted-foreground text-sm sm:text-base mb-4 line-clamp-2">{category.description}</p>
                      <Button variant="outline" className="w-full text-sm sm:text-base" data-testid={`button-category-${category.slug}`}>
                        <span className="font-serif">Découvrir</span>
                        <i className="fas fa-arrow-right ml-2 text-xs"></i>
                      </Button>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}
          
          <div className="text-center mt-12">
            <Link href="/shop">
              <Button size="lg" className="px-8 py-4" data-testid="button-shop-all">
                <i className="fas fa-cookie-bite mr-2"></i>
                Commander Maintenant
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Notre Histoire Section */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl font-serif font-bold text-foreground mb-6">Notre Histoire</h2>
                <p className="text-muted-foreground mb-8 leading-relaxed">
                  Nous c'est MS ! Et tout a commencé dans notre cuisine, autour d'un four chaud, d'un parfum de vanille et de chocolat, et de rires partagés avec nos proches. Chaque fournée de cookies était l'occasion de rassembler, de créer des souvenirs et d'offrir un petit moment de bonheur.
                </p>
                <Link href="/about">
                  <Button variant="outline" size="lg" data-testid="button-about">
                    <i className="fas fa-book-open mr-2"></i>
                    Découvrir Notre Histoire
                  </Button>
                </Link>
              </div>
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                  alt="Notre atelier MS Gourmets" 
                  className="w-full h-96 object-cover rounded-2xl shadow-xl"
                  data-testid="img-about-preview"
                />
                <div className="absolute inset-0 bg-primary/10 rounded-2xl"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Avis Clients Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-foreground mb-4">Avis Clients</h2>
            <p className="text-muted-foreground text-lg">Ce que nos clients disent de nos créations</p>
          </div>
          
          {/* Reviews Display */}
          <div className="max-w-4xl mx-auto mb-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <i key={i} className="fas fa-star"></i>
                      ))}
                    </div>
                  </div>
                  <p className="text-muted-foreground mb-4 italic">
                    "Des cookies absolument délicieux ! La texture est parfaite et les saveurs sont 
                    incroyables. Je recommande vivement !"
                  </p>
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mr-3">
                      <i className="fas fa-user text-primary"></i>
                    </div>
                    <div>
                      <p className="font-semibold text-sm">Marie L.</p>
                      <p className="text-xs text-muted-foreground">Cliente vérifiée</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <i key={i} className="fas fa-star"></i>
                      ))}
                    </div>
                  </div>
                  <p className="text-muted-foreground mb-4 italic">
                    "Mes enfants adorent ! Chaque commande est une fête. Merci pour ces moments 
                    de bonheur gourmand."
                  </p>
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mr-3">
                      <i className="fas fa-user text-primary"></i>
                    </div>
                    <div>
                      <p className="font-semibold text-sm">Pierre D.</p>
                      <p className="text-xs text-muted-foreground">Client fidèle</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <i key={i} className="fas fa-star"></i>
                      ))}
                    </div>
                  </div>
                  <p className="text-muted-foreground mb-4 italic">
                    "Une découverte extraordinaire ! La qualité artisanale se ressent dans chaque 
                    bouchée. Bravo !"
                  </p>
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mr-3">
                      <i className="fas fa-user text-primary"></i>
                    </div>
                    <div>
                      <p className="font-semibold text-sm">Sarah M.</p>
                      <p className="text-xs text-muted-foreground">Nouvelle cliente</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Leave Review Call-to-Action */}
          <div className="text-center">
            <div className="max-w-2xl mx-auto">
              <h3 className="text-2xl font-serif font-semibold mb-4">Partagez votre expérience</h3>
              <p className="text-muted-foreground mb-6">
                Vous avez goûté nos cookies ? Nous adorerions connaître votre avis !
              </p>
              <Link href="/shop">
                <Button size="lg" data-testid="button-leave-review">
                  <i className="fas fa-star mr-2"></i>
                  Laisser un Avis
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
