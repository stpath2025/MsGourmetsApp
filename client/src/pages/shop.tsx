import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import ProductCard from "@/components/product/product-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Shop() {
  const [location] = useLocation();
  const searchParams = new URLSearchParams(location.split('?')[1] || '');
  const selectedCategory = searchParams.get('category');
  const [activeCategory, setActiveCategory] = useState<string | null>(selectedCategory);

  const { data: categories = [], isLoading: categoriesLoading } = useQuery({
    queryKey: ["/api/categories"],
  });

  const { data: products = [], isLoading: productsLoading } = useQuery({
    queryKey: activeCategory ? ["/api/products", { categoryId: activeCategory }] : ["/api/products"],
    queryFn: async () => {
      const url = activeCategory 
        ? `/api/products?categoryId=${categories.find(c => c.slug === activeCategory)?.id}` 
        : "/api/products";
      const response = await fetch(url);
      return response.json();
    },
    enabled: !categoriesLoading,
  });

  const limitedEditions = [
    { name: "Fraise", price: "8.90", icon: "❤️", description: "Douceur estivale aux fraises fraîches" },
    { name: "Citron", price: "8.90", icon: "🍋", description: "Fraîcheur acidulée du citron" },
    { name: "Ananas Coco", price: "9.90", icon: "🌱", description: "Évasion tropicale exotique" },
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-serif font-bold text-foreground mb-4" data-testid="text-shop-title">
            Notre Boutique
          </h1>
          <p className="text-muted-foreground text-lg">
            Découvrez nos délicieuses créations artisanales
          </p>
        </div>

        {/* Category Filter */}
        <div className="mb-12">
          <div className="flex flex-wrap gap-4">
            <Button
              variant={activeCategory === null ? "default" : "outline"}
              onClick={() => setActiveCategory(null)}
              data-testid="button-filter-all"
            >
              Tous les Cookies
            </Button>
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={activeCategory === category.slug ? "default" : "outline"}
                onClick={() => setActiveCategory(category.slug)}
                data-testid={`button-filter-${category.slug}`}
              >
                {category.name}
              </Button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="mb-16">
          {productsLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="bg-muted rounded-2xl h-64 mb-4"></div>
                  <div className="h-6 bg-muted rounded mb-2"></div>
                  <div className="h-4 bg-muted rounded mb-4"></div>
                  <div className="h-10 bg-muted rounded"></div>
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🍪</div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Aucun produit disponible</h3>
              <p className="text-muted-foreground">
                {activeCategory 
                  ? "Aucun cookie disponible dans cette catégorie pour le moment."
                  : "Notre boutique se prépare... Revenez bientôt !"}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>

        {/* Limited Editions */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-serif font-bold text-foreground mb-4">Éditions Limitées</h3>
            <p className="text-muted-foreground">Saveurs exclusives disponibles pour une durée limitée</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {limitedEditions.map((edition, index) => (
              <Card key={index} className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl mb-3">{edition.icon}</div>
                  <h4 className="text-lg font-serif font-semibold text-foreground mb-2" data-testid={`text-limited-${edition.name.toLowerCase()}`}>
                    {edition.name}
                  </h4>
                  <p className="text-muted-foreground text-sm mb-3">{edition.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-primary font-bold" data-testid={`text-price-${edition.name.toLowerCase()}`}>
                      {edition.price} €
                    </span>
                    <Badge variant="secondary" className="text-xs">
                      Édition Limitée
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
