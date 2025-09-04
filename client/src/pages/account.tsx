import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { format } from "date-fns";
import { fr } from "date-fns/locale";

export default function Account() {
  const { user, isAuthenticated, isLoading } = useAuth();
  const { toast } = useToast();

  // Redirect if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Connexion Requise",
        description: "Veuillez vous connecter pour accéder à votre compte.",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, isLoading, toast]);

  const { data: orders = [], isLoading: ordersLoading } = useQuery({
    queryKey: ["/api/orders"],
    enabled: isAuthenticated,
  });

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

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending": return "bg-yellow-100 text-yellow-800";
      case "confirmed": return "bg-blue-100 text-blue-800";
      case "preparing": return "bg-orange-100 text-orange-800";
      case "ready": return "bg-green-100 text-green-800";
      case "delivered": return "bg-green-100 text-green-800";
      case "cancelled": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "pending": return "En attente";
      case "confirmed": return "Confirmée";
      case "preparing": return "En préparation";
      case "ready": return "Prête";
      case "delivered": return "Livrée";
      case "cancelled": return "Annulée";
      default: return status;
    }
  };

  return (
    <div className="min-h-screen">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-serif font-bold text-foreground mb-2" data-testid="text-account-title">
            Mon Compte
          </h1>
          <p className="text-muted-foreground">
            Bonjour {user?.firstName || user?.email} ! Gérez vos commandes et informations personnelles.
          </p>
        </div>

        <Tabs defaultValue="orders" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="orders" data-testid="tab-orders">Mes Commandes</TabsTrigger>
            <TabsTrigger value="profile" data-testid="tab-profile">Mon Profil</TabsTrigger>
            <TabsTrigger value="invoices" data-testid="tab-invoices">Mes Factures</TabsTrigger>
          </TabsList>

          {/* Orders Tab */}
          <TabsContent value="orders">
            <div className="space-y-6">
              {ordersLoading ? (
                <div className="space-y-4">
                  {[...Array(3)].map((_, i) => (
                    <Card key={i} className="animate-pulse">
                      <CardContent className="p-6">
                        <div className="h-6 bg-muted rounded mb-4"></div>
                        <div className="h-4 bg-muted rounded mb-2"></div>
                        <div className="h-4 bg-muted rounded w-1/2"></div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : orders.length === 0 ? (
                <Card>
                  <CardContent className="p-12 text-center">
                    <div className="text-6xl mb-4">📋</div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">Aucune commande</h3>
                    <p className="text-muted-foreground mb-6">
                      Vous n'avez pas encore passé de commande.
                    </p>
                    <Button data-testid="button-start-shopping">
                      <i className="fas fa-cookie-bite mr-2"></i>
                      Commencer mes Achats
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                orders.map((order: any) => (
                  <Card key={order.id}>
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-lg" data-testid={`text-order-${order.id}`}>
                            Commande #{order.id.slice(-8)}
                          </CardTitle>
                          <p className="text-muted-foreground text-sm">
                            {format(new Date(order.createdAt), "PPP à HH:mm", { locale: fr })}
                          </p>
                        </div>
                        <Badge className={getStatusColor(order.status)} data-testid={`status-order-${order.id}`}>
                          {getStatusText(order.status)}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <h4 className="font-semibold mb-2">Montant Total</h4>
                          <p className="text-2xl font-bold text-primary" data-testid={`text-total-${order.id}`}>
                            {parseFloat(order.total).toFixed(2)} €
                          </p>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Type de Commande</h4>
                          <p className="text-foreground" data-testid={`text-delivery-type-${order.id}`}>
                            {order.deliveryType === "delivery" ? "Livraison" : "Retrait en boutique"}
                          </p>
                          {order.deliveryDate && (
                            <p className="text-sm text-muted-foreground">
                              Prévu le {format(new Date(order.deliveryDate), "PPP", { locale: fr })}
                            </p>
                          )}
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Paiement</h4>
                          <p data-testid={`text-payment-status-${order.id}`}>
                            {order.paymentStatus === "succeeded" ? "✅ Payé" : "⏳ En attente"}
                          </p>
                        </div>
                      </div>
                      {order.notes && (
                        <div className="mt-4 pt-4 border-t">
                          <h4 className="font-semibold mb-2">Notes</h4>
                          <p className="text-muted-foreground">{order.notes}</p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </TabsContent>

          {/* Profile Tab */}
          <TabsContent value="profile">
            <Card>
              <CardHeader>
                <CardTitle>Informations Personnelles</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-foreground font-medium mb-2">Prénom</label>
                    <p className="text-foreground bg-muted p-3 rounded-lg" data-testid="text-user-firstname">
                      {user?.firstName || "Non renseigné"}
                    </p>
                  </div>
                  <div>
                    <label className="block text-foreground font-medium mb-2">Nom</label>
                    <p className="text-foreground bg-muted p-3 rounded-lg" data-testid="text-user-lastname">
                      {user?.lastName || "Non renseigné"}
                    </p>
                  </div>
                </div>
                
                <div>
                  <label className="block text-foreground font-medium mb-2">Email</label>
                  <p className="text-foreground bg-muted p-3 rounded-lg" data-testid="text-user-email">
                    {user?.email || "Non renseigné"}
                  </p>
                </div>
                
                <div>
                  <label className="block text-foreground font-medium mb-2">Téléphone</label>
                  <p className="text-foreground bg-muted p-3 rounded-lg" data-testid="text-user-phone">
                    {user?.phone || "Non renseigné"}
                  </p>
                </div>
                
                <div>
                  <label className="block text-foreground font-medium mb-2">Adresse</label>
                  <p className="text-foreground bg-muted p-3 rounded-lg" data-testid="text-user-address">
                    {user?.address || "Non renseignée"}
                  </p>
                </div>
                
                <Button variant="outline" data-testid="button-edit-profile">
                  <i className="fas fa-edit mr-2"></i>
                  Modifier mes Informations
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Invoices Tab */}
          <TabsContent value="invoices">
            <Card>
              <CardHeader>
                <CardTitle>Mes Factures</CardTitle>
              </CardHeader>
              <CardContent>
                {orders.filter((order: any) => order.paymentStatus === "succeeded").length === 0 ? (
                  <div className="text-center py-12">
                    <div className="text-6xl mb-4">📄</div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">Aucune facture</h3>
                    <p className="text-muted-foreground">
                      Vos factures apparaîtront ici après vos achats.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {orders
                      .filter((order: any) => order.paymentStatus === "succeeded")
                      .map((order: any) => (
                        <div key={order.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                          <div>
                            <h4 className="font-semibold" data-testid={`text-invoice-${order.id}`}>
                              Facture #{order.id.slice(-8)}
                            </h4>
                            <p className="text-sm text-muted-foreground">
                              {format(new Date(order.createdAt), "PPP", { locale: fr })}
                            </p>
                            <p className="text-primary font-bold">
                              {parseFloat(order.total).toFixed(2)} €
                            </p>
                          </div>
                          <Button variant="outline" size="sm" data-testid={`button-download-invoice-${order.id}`}>
                            <i className="fas fa-download mr-2"></i>
                            Télécharger
                          </Button>
                        </div>
                      ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
