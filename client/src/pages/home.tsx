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

  return (
    <div className="min-h-screen">
      <Header />
      
      <HeroSection />
      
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
            <h2 className="text-4xl font-serif font-bold text-foreground mb-4">Notre Boutique</h2>
            <p className="text-muted-foreground text-lg">Découvrez nos délicieuses créations artisanales</p>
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
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {categories.map((category: Category) => (
                <Link key={category.id} href={`/shop?category=${category.slug}`}>
                  <Card className="group cursor-pointer transition-all duration-300 hover:shadow-xl hover:scale-105">
                    <CardContent className="p-6 text-center">
                      <div className="text-4xl mb-4">
                        {category.slug === 'cookie-moment' && '🍪'}
                        {category.slug === 'cookies-fourres' && '🥜'}
                        {category.slug === 'cookies-gourmets' && '✨'}
                        {category.slug === 'cookies-pizzas' && '🍕'}
                      </div>
                      <h3 className="text-xl font-serif font-semibold text-foreground mb-2" data-testid={`text-category-${category.slug}`}>
                        {category.name}
                      </h3>
                      <p className="text-muted-foreground mb-4">{category.description}</p>
                      <Button variant="outline" className="w-full" data-testid={`button-category-${category.slug}`}>
                        Découvrir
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

      <Footer />
    </div>
  );
}
