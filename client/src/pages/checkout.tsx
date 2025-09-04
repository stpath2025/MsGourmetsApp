import { useStripe, Elements, PaymentElement, useElements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { useEffect, useState } from 'react';
import { useLocation } from 'wouter';
import { useMutation, useQuery } from '@tanstack/react-query';
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { isUnauthorizedError } from "@/lib/authUtils";
import Header from "@/components/layout/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { CartItem } from "@shared/schema";

// Initialize Stripe only if public key is available
let stripePromise: Promise<any> | null = null;
if (import.meta.env.VITE_STRIPE_PUBLIC_KEY) {
  stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);
} else {
  console.warn('Stripe public key not found: Payment features will be disabled.');
}

const CheckoutForm = ({ total, deliveryType, setDeliveryType, notes, setNotes }: any) => {
  const stripe = useStripe();
  const elements = useElements();
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/account?tab=orders`,
      },
    });

    if (error) {
      toast({
        title: "Erreur de Paiement",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const deliveryFee = deliveryType === "delivery" ? 3.90 : 0;
  const finalTotal = total + deliveryFee;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Order Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-serif">Récapitulatif de Commande</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <Label className="text-base font-semibold">Type de livraison</Label>
            <RadioGroup value={deliveryType} onValueChange={setDeliveryType} className="mt-2">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="delivery" id="delivery" data-testid="radio-delivery" />
                <Label htmlFor="delivery" className="flex-1">
                  <div className="flex justify-between">
                    <span>Livraison (24h)</span>
                    <span className="font-semibold">3,90 €</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Commandez avant 18h pour une livraison le lendemain
                  </p>
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="pickup" id="pickup" data-testid="radio-pickup" />
                <Label htmlFor="pickup" className="flex-1">
                  <div className="flex justify-between">
                    <span>Retrait en boutique</span>
                    <span className="font-semibold">Gratuit</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    123 Rue des Gourmets, 59300 Valenciennes
                  </p>
                </Label>
              </div>
            </RadioGroup>
          </div>

          <div>
            <Label htmlFor="notes" className="text-base font-semibold">Notes (optionnel)</Label>
            <Textarea 
              id="notes"
              placeholder="Instructions spéciales, allergies, etc."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="mt-2"
              data-testid="textarea-order-notes"
            />
          </div>

          <div className="border-t pt-4 space-y-2">
            <div className="flex justify-between">
              <span>Sous-total:</span>
              <span data-testid="text-subtotal">{total.toFixed(2)} €</span>
            </div>
            <div className="flex justify-between">
              <span>Frais de livraison:</span>
              <span data-testid="text-delivery-fee">{deliveryFee.toFixed(2)} €</span>
            </div>
            <div className="flex justify-between text-lg font-bold border-t pt-2">
              <span>Total:</span>
              <span className="text-primary" data-testid="text-final-total">{finalTotal.toFixed(2)} €</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Payment Form */}
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-serif">Paiement Sécurisé</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <PaymentElement />
            <Button 
              type="submit" 
              disabled={!stripe} 
              className="w-full py-3 text-lg"
              data-testid="button-confirm-payment"
            >
              <i className="fas fa-credit-card mr-2"></i>
              Confirmer le Paiement - {finalTotal.toFixed(2)} €
            </Button>
          </form>
          
          <div className="mt-6 text-center">
            <div className="flex items-center justify-center space-x-4 text-sm text-muted-foreground">
              <i className="fas fa-lock"></i>
              <span>Paiement 100% sécurisé avec Stripe</span>
            </div>
            <div className="flex justify-center space-x-4 mt-2">
              <i className="fab fa-cc-visa text-2xl text-muted-foreground"></i>
              <i className="fab fa-cc-mastercard text-2xl text-muted-foreground"></i>
              <i className="fab fa-paypal text-2xl text-muted-foreground"></i>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default function Checkout() {
  const { user, isAuthenticated, isLoading } = useAuth();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [clientSecret, setClientSecret] = useState("");
  const [deliveryType, setDeliveryType] = useState("delivery");
  const [notes, setNotes] = useState("");

  // Redirect if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Connexion Requise",
        description: "Veuillez vous connecter pour passer commande.",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, isLoading, toast]);

  const { data: cartItems = [] } = useQuery({
    queryKey: ["/api/cart"],
    enabled: isAuthenticated,
  });

  const createOrderMutation = useMutation({
    mutationFn: async (orderData: any) => {
      const response = await apiRequest("POST", "/api/orders", orderData);
      return response.json();
    },
    onSuccess: async (order) => {
      // Calculate total with delivery fee
      const subtotal = cartItems.reduce((sum: number, item: any) => {
        return sum + (parseFloat(item.product.price) * item.quantity);
      }, 0);
      const deliveryFee = deliveryType === "delivery" ? 3.90 : 0;
      const total = subtotal + deliveryFee;

      // Create payment intent
      try {
        const response = await apiRequest("POST", "/api/create-payment-intent", {
          amount: total,
          orderId: order.id,
        });
        const data = await response.json();
        setClientSecret(data.clientSecret);
      } catch (error) {
        if (isUnauthorizedError(error as Error)) {
          toast({
            title: "Session Expirée",
            description: "Veuillez vous reconnecter.",
            variant: "destructive",
          });
          setTimeout(() => {
            window.location.href = "/api/login";
          }, 500);
          return;
        }
        toast({
          title: "Erreur",
          description: "Impossible de créer l'intention de paiement",
          variant: "destructive",
        });
      }
    },
    onError: (error) => {
      if (isUnauthorizedError(error as Error)) {
        toast({
          title: "Session Expirée",
          description: "Veuillez vous reconnecter.",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Erreur",
        description: "Impossible de créer la commande",
        variant: "destructive",
      });
    },
  });

  useEffect(() => {
    if (isAuthenticated && cartItems.length > 0 && !clientSecret) {
      // Calculate order details
      const subtotal = cartItems.reduce((sum: number, item: any) => {
        return sum + (parseFloat(item.product.price) * item.quantity);
      }, 0);
      const deliveryFee = deliveryType === "delivery" ? 3.90 : 0;
      const total = subtotal + deliveryFee;

      // Create the order
      const deliveryDate = new Date();
      deliveryDate.setDate(deliveryDate.getDate() + 1); // Next day delivery

      createOrderMutation.mutate({
        total: total.toString(),
        deliveryType,
        deliveryFee: deliveryFee.toString(),
        deliveryDate,
        notes: notes || null,
      });
    }
  }, [isAuthenticated, cartItems, deliveryType, notes]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return null; // Will redirect via useEffect
  }

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen">
        <Header />
        <div className="container mx-auto px-4 py-16">
          <div className="text-center">
            <div className="text-6xl mb-4">🛒</div>
            <h1 className="text-3xl font-serif font-bold text-foreground mb-4">Votre panier est vide</h1>
            <p className="text-muted-foreground mb-8">
              Ajoutez quelques délicieux cookies avant de passer commande !
            </p>
            <Button onClick={() => setLocation("/shop")} data-testid="button-go-shopping">
              <i className="fas fa-cookie-bite mr-2"></i>
              Aller à la Boutique
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (!clientSecret) {
    return (
      <div className="min-h-screen">
        <Header />
        <div className="container mx-auto px-4 py-16">
          <div className="text-center">
            <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4" />
            <p className="text-muted-foreground">Préparation de votre commande...</p>
          </div>
        </div>
      </div>
    );
  }

  const subtotal = cartItems.reduce((sum: number, item: any) => {
    return sum + (parseFloat(item.product.price) * item.quantity);
  }, 0);

  return (
    <div className="min-h-screen">
      <Header />
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-serif font-bold text-foreground mb-4" data-testid="text-checkout-title">
            Finaliser la Commande
          </h1>
        </div>

        <Elements stripe={stripePromise} options={{ clientSecret }}>
          <CheckoutForm 
            total={subtotal}
            deliveryType={deliveryType}
            setDeliveryType={setDeliveryType}
            notes={notes}
            setNotes={setNotes}
          />
        </Elements>
      </div>
    </div>
  );
}
