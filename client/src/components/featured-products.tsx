import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Plus } from "lucide-react";
import type { Product } from "@shared/schema";

export default function FeaturedProducts() {
  const { data: products, isLoading } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  const featuredProducts = products?.filter(product => product.featured) || [];

  if (isLoading) {
    return (
      <section id="produits" className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
              Nos Spécialités Artisanales
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Chaque cookie est préparé avec amour et des ingrédients sélectionnés pour vous offrir une expérience unique.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-card rounded-xl shadow-lg overflow-hidden animate-pulse">
                <div className="w-full h-48 bg-muted"></div>
                <div className="p-6">
                  <div className="h-6 bg-muted rounded mb-2"></div>
                  <div className="h-4 bg-muted rounded mb-4"></div>
                  <div className="flex items-center justify-between">
                    <div className="h-8 w-20 bg-muted rounded"></div>
                    <div className="h-10 w-24 bg-muted rounded"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="produits" className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
            Nos Spécialités Artisanales
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Chaque cookie est préparé avec amour et des ingrédients sélectionnés pour vous offrir une expérience unique.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProducts.length > 0 ? (
            featuredProducts.map((product) => (
              <Card key={product.id} className="bg-card rounded-xl shadow-lg overflow-hidden card-hover">
                <img 
                  src={product.imageUrl} 
                  alt={product.name}
                  className="w-full h-48 object-cover"
                />
                <CardContent className="p-6">
                  <h3 className="font-serif text-xl font-semibold text-card-foreground mb-2">
                    {product.name}
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    {product.shortDescription || product.description}
                  </p>
                </CardContent>
                <CardFooter className="p-6 pt-0 flex items-center justify-between">
                  <span className="text-2xl font-bold text-primary">
                    {parseFloat(product.price).toFixed(2)}€
                  </span>
                  <Button 
                    className="hover:bg-primary/90"
                    data-testid={`button-add-product-${product.id}`}
                  >
                    <Plus className="mr-1 h-4 w-4" />
                    Ajouter
                  </Button>
                </CardFooter>
              </Card>
            ))
          ) : (
            // Default products when none are available
            <>
              <Card className="bg-card rounded-xl shadow-lg overflow-hidden card-hover">
                <img 
                  src="https://images.unsplash.com/photo-1499636136210-6f4ee915583e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                  alt="Cookies aux pépites de chocolat"
                  className="w-full h-48 object-cover"
                />
                <CardContent className="p-6">
                  <h3 className="font-serif text-xl font-semibold text-card-foreground mb-2">
                    Cookies Chocolat Traditionnel
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    Notre recette classique avec de vrais morceaux de chocolat belge et une pointe de fleur de sel.
                  </p>
                </CardContent>
                <CardFooter className="p-6 pt-0 flex items-center justify-between">
                  <span className="text-2xl font-bold text-primary">12,90€</span>
                  <Button className="hover:bg-primary/90" data-testid="button-add-chocolate">
                    <Plus className="mr-1 h-4 w-4" />
                    Ajouter
                  </Button>
                </CardFooter>
              </Card>

              <Card className="bg-card rounded-xl shadow-lg overflow-hidden card-hover">
                <img 
                  src="https://images.unsplash.com/photo-1558961363-fa8fdf82db35?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                  alt="Cookies à l'avoine et fruits secs"
                  className="w-full h-48 object-cover"
                />
                <CardContent className="p-6">
                  <h3 className="font-serif text-xl font-semibold text-card-foreground mb-2">
                    Cookies Avoine & Cranberries
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    Un mélange gourmand d'avoine, cranberries séchées et amandes pour une texture irrésistible.
                  </p>
                </CardContent>
                <CardFooter className="p-6 pt-0 flex items-center justify-between">
                  <span className="text-2xl font-bold text-primary">14,50€</span>
                  <Button className="hover:bg-primary/90" data-testid="button-add-oatmeal">
                    <Plus className="mr-1 h-4 w-4" />
                    Ajouter
                  </Button>
                </CardFooter>
              </Card>

              <Card className="bg-card rounded-xl shadow-lg overflow-hidden card-hover">
                <img 
                  src="https://images.unsplash.com/photo-1606313564200-e75d5e30476c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                  alt="Cookies double chocolat"
                  className="w-full h-48 object-cover"
                />
                <CardContent className="p-6">
                  <h3 className="font-serif text-xl font-semibold text-card-foreground mb-2">
                    Cookies Double Chocolat
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    Pour les vrais amateurs : pâte au cacao et éclats de chocolat blanc et noir.
                  </p>
                </CardContent>
                <CardFooter className="p-6 pt-0 flex items-center justify-between">
                  <span className="text-2xl font-bold text-primary">15,90€</span>
                  <Button className="hover:bg-primary/90" data-testid="button-add-double-chocolate">
                    <Plus className="mr-1 h-4 w-4" />
                    Ajouter
                  </Button>
                </CardFooter>
              </Card>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
