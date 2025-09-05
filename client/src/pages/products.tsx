import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { Category } from "@shared/schema";

export default function Products() {
  const { data: categories = [], isLoading } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  const getCategoryImage = (slug: string) => {
    switch (slug) {
      case 'cookies-gourmets':
        return 'https://images.unsplash.com/photo-1570197788417-0e82375c9371?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600';
      case 'cookies-fourres':
        return 'https://images.unsplash.com/photo-1551024506-0bccd828d307?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600';
      case 'cookies-pizzas':
        return 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600';
      case 'cookie-moment':
        return 'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600';
      default:
        return 'https://images.unsplash.com/photo-1570197788417-0e82375c9371?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600';
    }
  };

  const getCategoryDescription = (slug: string) => {
    switch (slug) {
      case 'cookies-gourmets':
        return 'Nos créations d\'exception alliant tradition française et innovation gourmande. Chaque cookie est une œuvre d\'art culinaire préparée avec des ingrédients premium sélectionnés avec le plus grand soin.';
      case 'cookies-fourres':
        return 'L\'indulgence à son apogée ! Nos cookies fourrés révèlent des cœurs généreux de ganache, caramel, ou pâte à tartiner qui fondent délicatement en bouche pour une expérience gustative intense et mémorable.';
      case 'cookies-pizzas':
        return 'Le format familial parfait pour partager ! Nos cookies pizzas géants de 30cm de diamètre sont pensés pour 8 personnes et transforment chaque moment en célébration gourmande collective.';
      case 'cookie-moment':
        return 'Notre création quotidienne unique qui change chaque jour ! Une surprise artisanale qui vous fait découvrir de nouvelles saveurs et textures, fruit de l\'imagination créative de nos pâtissières.';
      default:
        return 'Découvrez cette catégorie de cookies artisanaux préparés avec passion dans notre atelier valenciennois.';
    }
  };

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-primary/10 to-secondary/10">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-serif font-bold text-foreground mb-6" data-testid="text-products-title">
              Nos Catégories de Produits
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Explorez l'univers gourmand des cookies MS Gourmets à travers nos différentes créations artisanales
            </p>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          {isLoading ? (
            <div className="space-y-16">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                      <div className="bg-muted rounded-2xl h-96"></div>
                      <div className="space-y-4">
                        <div className="h-8 bg-muted rounded w-3/4"></div>
                        <div className="h-4 bg-muted rounded"></div>
                        <div className="h-4 bg-muted rounded w-5/6"></div>
                        <div className="h-12 bg-muted rounded w-1/3"></div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-20">
              {categories.map((category: Category, index: number) => (
                <div key={category.id} className="max-w-6xl mx-auto">
                  <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                    index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                  }`}>
                    <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                      <div className="relative">
                        <img 
                          src={getCategoryImage(category.slug)} 
                          alt={category.name} 
                          className="w-full h-96 object-cover rounded-2xl shadow-xl"
                          data-testid={`img-category-${category.slug}`}
                        />
                        <div className="absolute inset-0 bg-primary/10 rounded-2xl"></div>
                        <div className="absolute top-6 left-6">
                          <div className="bg-background/90 backdrop-blur-sm rounded-full w-16 h-16 flex items-center justify-center">
                            <span className="text-2xl">
                              {category.slug === 'cookie-moment' && '🍪'}
                              {category.slug === 'cookies-fourres' && '🥜'}
                              {category.slug === 'cookies-gourmets' && '✨'}
                              {category.slug === 'cookies-pizzas' && '🍕'}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                      <div className="space-y-6">
                        <div>
                          <h2 className="text-4xl font-serif font-bold text-foreground mb-4" data-testid={`text-category-title-${category.slug}`}>
                            {category.name}
                          </h2>
                          <p className="text-lg text-muted-foreground leading-relaxed">
                            {getCategoryDescription(category.slug)}
                          </p>
                        </div>
                        
                        <div className="space-y-4">
                          <h3 className="text-lg font-semibold text-foreground">Caractéristiques :</h3>
                          <ul className="space-y-2 text-muted-foreground">
                            {category.slug === 'cookies-gourmets' && (
                              <>
                                <li className="flex items-center">
                                  <i className="fas fa-check text-primary mr-3"></i>
                                  Ingrédients premium sélectionnés
                                </li>
                                <li className="flex items-center">
                                  <i className="fas fa-check text-primary mr-3"></i>
                                  Techniques artisanales traditionnelles
                                </li>
                                <li className="flex items-center">
                                  <i className="fas fa-check text-primary mr-3"></i>
                                  Recettes signatures exclusives
                                </li>
                              </>
                            )}
                            {category.slug === 'cookies-fourres' && (
                              <>
                                <li className="flex items-center">
                                  <i className="fas fa-check text-primary mr-3"></i>
                                  Cœur généreux et fondant
                                </li>
                                <li className="flex items-center">
                                  <i className="fas fa-check text-primary mr-3"></i>
                                  Variété de garnitures artisanales
                                </li>
                                <li className="flex items-center">
                                  <i className="fas fa-check text-primary mr-3"></i>
                                  Texture croustillante et moelleuse
                                </li>
                              </>
                            )}
                            {category.slug === 'cookies-pizzas' && (
                              <>
                                <li className="flex items-center">
                                  <i className="fas fa-check text-primary mr-3"></i>
                                  Format familial 30cm de diamètre
                                </li>
                                <li className="flex items-center">
                                  <i className="fas fa-check text-primary mr-3"></i>
                                  Parfait pour 8 personnes
                                </li>
                                <li className="flex items-center">
                                  <i className="fas fa-check text-primary mr-3"></i>
                                  Idéal pour les moments de partage
                                </li>
                              </>
                            )}
                            {category.slug === 'cookie-moment' && (
                              <>
                                <li className="flex items-center">
                                  <i className="fas fa-check text-primary mr-3"></i>
                                  Création quotidienne unique
                                </li>
                                <li className="flex items-center">
                                  <i className="fas fa-check text-primary mr-3"></i>
                                  Nouvelles saveurs à découvrir
                                </li>
                                <li className="flex items-center">
                                  <i className="fas fa-check text-primary mr-3"></i>
                                  Surprise gourmande garantie
                                </li>
                              </>
                            )}
                          </ul>
                        </div>
                        
                        <div className="flex flex-col sm:flex-row gap-4">
                          <Link href={`/shop?category=${category.slug}`}>
                            <Button size="lg" className="w-full sm:w-auto" data-testid={`button-category-${category.slug}`}>
                              <i className="fas fa-shopping-bag mr-2"></i>
                              Découvrir la Collection
                            </Button>
                          </Link>
                          <Link href="/shop">
                            <Button variant="outline" size="lg" className="w-full sm:w-auto">
                              <i className="fas fa-eye mr-2"></i>
                              Voir Tous les Produits
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-serif font-bold text-foreground mb-6">
              Prêt à Goûter l'Excellence ?
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Choisissez votre catégorie préférée et découvrez pourquoi nos clients nous font confiance
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/shop">
                <Button size="lg" data-testid="button-products-shop">
                  <i className="fas fa-cookie-bite mr-2"></i>
                  Commander Maintenant
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline" size="lg" data-testid="button-products-contact">
                  <i className="fas fa-question-circle mr-2"></i>
                  Besoin de Conseils ?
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