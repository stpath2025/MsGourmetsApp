import { useCart } from "@/components/cart/cart-provider";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: string;
  imageUrl: string;
  ingredients?: string;
  allergens: string[];
  isFeatured: boolean;
  isAvailable: boolean;
  stock: number;
}

interface ProductCardProps {
  product: Product;
  showImage?: boolean;
}

export default function ProductCard({ product, showImage = true }: ProductCardProps) {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product.id, 1);
  };

  return (
    <Card className="h-full transition-all hover:shadow-xl group">
      <CardContent className="p-0">
        {showImage && (
          <div className="relative overflow-hidden rounded-t-lg">
            <img
              src={product.imageUrl}
              alt={product.name}
              className="w-full h-48 object-cover transition-transform group-hover:scale-105"
              data-testid={`img-product-${product.id}`}
            />
            {product.isFeatured && (
              <Badge className="absolute top-3 right-3 bg-primary text-primary-foreground">
                ⭐ Du Moment
              </Badge>
            )}
            {!product.isAvailable && (
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                <Badge variant="destructive" className="text-sm">
                  Indisponible
                </Badge>
              </div>
            )}
          </div>
        )}
        
        <div className="p-6">
          <div className="flex justify-between items-start mb-3">
            <h3 className="text-xl font-serif font-semibold text-foreground" data-testid={`text-product-name-${product.id}`}>
              {product.name}
            </h3>
            <span className="text-lg font-bold text-primary" data-testid={`text-product-price-${product.id}`}>
              {parseFloat(product.price).toFixed(2)} €
            </span>
          </div>
          
          <p className="text-muted-foreground text-sm mb-4 line-clamp-2" data-testid={`text-product-description-${product.id}`}>
            {product.description}
          </p>
          
          {product.allergens && product.allergens.length > 0 && (
            <div className="flex flex-wrap gap-1 mb-4">
              {product.allergens.map((allergen) => (
                <Badge key={allergen} variant="outline" className="text-xs">
                  {allergen}
                </Badge>
              ))}
            </div>
          )}
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              {product.stock > 0 ? (
                <Badge variant="secondary" className="text-xs">
                  {product.stock} en stock
                </Badge>
              ) : (
                <Badge variant="destructive" className="text-xs">
                  Rupture de stock
                </Badge>
              )}
            </div>
            
            <Button
              onClick={handleAddToCart}
              disabled={!product.isAvailable || product.stock === 0}
              className="transition-all transform hover:scale-105"
              data-testid={`button-add-to-cart-${product.id}`}
            >
              {!product.isAvailable || product.stock === 0 ? (
                "Indisponible"
              ) : (
                <>
                  <i className="fas fa-plus mr-2"></i>
                  Ajouter
                </>
              )}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
