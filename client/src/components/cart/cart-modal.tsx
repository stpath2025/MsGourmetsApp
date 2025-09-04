import { useLocation } from "wouter";
import { useCart } from "./cart-provider";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { useState } from "react";

export default function CartModal() {
  const { items, total, isOpen, setIsOpen, updateQuantity, removeFromCart } = useCart();
  const [, setLocation] = useLocation();
  const [deliveryType, setDeliveryType] = useState("delivery");

  const deliveryFee = deliveryType === "delivery" ? 3.90 : 0;
  const finalTotal = total + deliveryFee;

  const handleCheckout = () => {
    setIsOpen(false);
    setLocation("/checkout");
  };

  const handleQuantityChange = (productId: string, change: number) => {
    const item = items.find(item => item.productId === productId);
    if (item) {
      const newQuantity = item.quantity + change;
      if (newQuantity <= 0) {
        removeFromCart(productId);
      } else {
        updateQuantity(productId, newQuantity);
      }
    }
  };

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetContent side="right" className="w-full max-w-md flex flex-col">
        <SheetHeader>
          <SheetTitle className="text-2xl font-serif flex items-center justify-between">
            Mon Panier
            <Badge variant="secondary" data-testid="badge-cart-items">
              {items.length} {items.length === 1 ? "article" : "articles"}
            </Badge>
          </SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <div className="text-6xl mb-4">🛒</div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Votre panier est vide</h3>
              <p className="text-muted-foreground mb-6">
                Ajoutez quelques délicieux cookies !
              </p>
              <Button 
                onClick={() => {
                  setIsOpen(false);
                  setLocation("/shop");
                }}
                data-testid="button-go-shop"
              >
                <i className="fas fa-cookie-bite mr-2"></i>
                Aller à la Boutique
              </Button>
            </div>
          </div>
        ) : (
          <>
            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto space-y-4 py-4">
              {items.map((item) => (
                <div key={item.id} className="flex items-center space-x-4 p-4 bg-card rounded-lg">
                  <img
                    src={item.product.imageUrl}
                    alt={item.product.name}
                    className="w-16 h-16 object-cover rounded-lg flex-shrink-0"
                    data-testid={`img-cart-item-${item.productId}`}
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-foreground truncate" data-testid={`text-cart-item-name-${item.productId}`}>
                      {item.product.name}
                    </h4>
                    <p className="text-sm text-primary font-bold" data-testid={`text-cart-item-price-${item.productId}`}>
                      {parseFloat(item.product.price).toFixed(2)} €
                    </p>
                    {item.product.allergens && item.product.allergens.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-1">
                        {item.product.allergens.slice(0, 2).map((allergen) => (
                          <Badge key={allergen} variant="outline" className="text-xs">
                            {allergen}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="flex flex-col items-end space-y-2">
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-8 w-8 p-0"
                        onClick={() => handleQuantityChange(item.productId, -1)}
                        data-testid={`button-decrease-${item.productId}`}
                      >
                        <i className="fas fa-minus text-xs"></i>
                      </Button>
                      <span className="font-semibold min-w-[2rem] text-center" data-testid={`text-quantity-${item.productId}`}>
                        {item.quantity}
                      </span>
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-8 w-8 p-0"
                        onClick={() => handleQuantityChange(item.productId, 1)}
                        data-testid={`button-increase-${item.productId}`}
                      >
                        <i className="fas fa-plus text-xs"></i>
                      </Button>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-red-500 hover:text-red-700 h-8"
                      onClick={() => removeFromCart(item.productId)}
                      data-testid={`button-remove-${item.productId}`}
                    >
                      <i className="fas fa-trash text-xs"></i>
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            <Separator />

            {/* Delivery Options */}
            <div className="space-y-4">
              <h4 className="font-semibold text-foreground">Options de récupération</h4>
              <RadioGroup value={deliveryType} onValueChange={setDeliveryType}>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="delivery" id="cart-delivery" data-testid="radio-cart-delivery" />
                  <Label htmlFor="cart-delivery" className="flex-1 cursor-pointer">
                    <div className="flex justify-between">
                      <span>Livraison (24h)</span>
                      <span className="font-semibold">3,90 €</span>
                    </div>
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="pickup" id="cart-pickup" data-testid="radio-cart-pickup" />
                  <Label htmlFor="cart-pickup" className="flex-1 cursor-pointer">
                    <div className="flex justify-between">
                      <span>Retrait en boutique</span>
                      <span className="font-semibold">Gratuit</span>
                    </div>
                  </Label>
                </div>
              </RadioGroup>
            </div>

            <Separator />

            {/* Total */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Sous-total:</span>
                <span data-testid="text-cart-subtotal">{total.toFixed(2)} €</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Frais de livraison:</span>
                <span data-testid="text-cart-delivery-fee">{deliveryFee.toFixed(2)} €</span>
              </div>
              <div className="flex justify-between text-lg font-bold border-t pt-2">
                <span>Total:</span>
                <span className="text-primary" data-testid="text-cart-total">{finalTotal.toFixed(2)} €</span>
              </div>
            </div>

            {/* Checkout Button */}
            <Button
              className="w-full py-3 text-lg"
              onClick={handleCheckout}
              disabled={items.length === 0}
              data-testid="button-checkout"
            >
              <i className="fas fa-credit-card mr-2"></i>
              Procéder au Paiement
            </Button>

            {/* 24h Advance Notice */}
            <div className="bg-primary/5 rounded-lg p-3 text-center">
              <p className="text-xs text-muted-foreground">
                <i className="fas fa-info-circle mr-1"></i>
                Commande obligatoire 24h à l'avance
              </p>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
