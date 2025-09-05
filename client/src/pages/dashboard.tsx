import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { useEffect } from "react";
import type { Order, Favorite, Notification, Invoice, User } from "@shared/schema";

export default function Dashboard() {
  const { user, isLoading: authLoading } = useAuth();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("overview");

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!authLoading && !user) {
      toast({
        title: "Accès non autorisé",
        description: "Vous devez être connecté pour accéder à votre espace personnel.",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [user, authLoading, toast]);

  // Fetch user data
  const { data: orders = [], isLoading: ordersLoading } = useQuery<Order[]>({
    queryKey: ["/api/orders"],
    enabled: !!user,
  });

  const { data: favorites = [], isLoading: favoritesLoading } = useQuery<Favorite[]>({
    queryKey: ["/api/favorites"],
    enabled: !!user,
  });

  const { data: notifications = [], isLoading: notificationsLoading } = useQuery<Notification[]>({
    queryKey: ["/api/notifications"],
    enabled: !!user,
  });

  const { data: invoices = [], isLoading: invoicesLoading } = useQuery<Invoice[]>({
    queryKey: ["/api/invoices"],
    enabled: !!user,
  });

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" aria-label="Loading"/>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  // Statistics for overview
  const stats = {
    totalOrders: orders.length,
    pendingOrders: orders.filter(o => o.status === "pending").length,
    totalSpent: orders.reduce((sum, order) => sum + parseFloat(order.total), 0),
    favoriteItems: favorites.length,
    unreadNotifications: notifications.filter(n => !n.isRead).length,
    unpaidInvoices: invoices.filter(i => i.status !== "paid").length,
  };

  return (
    <div className="min-h-screen">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-serif font-bold text-foreground mb-2" data-testid="text-dashboard-title">
            Mon Espace Personnel
          </h1>
          <p className="text-muted-foreground">
            Bienvenue {user.firstName || user.email}, gérez vos commandes, favoris et préférences.
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <TabsList className="grid grid-cols-2 md:grid-cols-6 gap-2 bg-muted p-2 rounded-lg">
            <TabsTrigger value="overview" className="text-sm" data-testid="tab-overview">
              <i className="fas fa-chart-line mr-2"></i>
              Aperçu
            </TabsTrigger>
            <TabsTrigger value="orders" className="text-sm" data-testid="tab-orders">
              <i className="fas fa-shopping-bag mr-2"></i>
              Commandes
              {stats.pendingOrders > 0 && (
                <Badge variant="destructive" className="ml-2">{stats.pendingOrders}</Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="favorites" className="text-sm" data-testid="tab-favorites">
              <i className="fas fa-heart mr-2"></i>
              Favoris
              <Badge variant="secondary" className="ml-2">{stats.favoriteItems}</Badge>
            </TabsTrigger>
            <TabsTrigger value="profile" className="text-sm" data-testid="tab-profile">
              <i className="fas fa-user mr-2"></i>
              Profil
            </TabsTrigger>
            <TabsTrigger value="invoices" className="text-sm" data-testid="tab-invoices">
              <i className="fas fa-file-invoice mr-2"></i>
              Factures
              {stats.unpaidInvoices > 0 && (
                <Badge variant="destructive" className="ml-2">{stats.unpaidInvoices}</Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="notifications" className="text-sm" data-testid="tab-notifications">
              <i className="fas fa-bell mr-2"></i>
              Notifications
              {stats.unreadNotifications > 0 && (
                <Badge variant="destructive" className="ml-2">{stats.unreadNotifications}</Badge>
              )}
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium">Commandes Totales</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-primary">{stats.totalOrders}</div>
                  <p className="text-sm text-muted-foreground mt-2">
                    {stats.pendingOrders > 0 && `${stats.pendingOrders} en cours`}
                  </p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium">Montant Total</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-primary">{stats.totalSpent.toFixed(2)} €</div>
                  <p className="text-sm text-muted-foreground mt-2">Depuis l'inscription</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium">Produits Favoris</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-primary">{stats.favoriteItems}</div>
                  <p className="text-sm text-muted-foreground mt-2">Dans votre liste</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium">Notifications</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-primary">{stats.unreadNotifications}</div>
                  <p className="text-sm text-muted-foreground mt-2">Non lues</p>
                </CardContent>
              </Card>
            </div>

            {/* Recent activity */}
            <div className="mt-8 space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-4">Activité Récente</h3>
                <div className="space-y-4">
                  {orders.slice(0, 3).map((order) => (
                    <Card key={order.id}>
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-medium">Commande #{order.id.slice(-8)}</div>
                            <div className="text-sm text-muted-foreground">
                              {order.orderDate ? new Date(order.orderDate).toLocaleDateString('fr-FR') : 'Date inconnue'}
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-bold">{parseFloat(order.total).toFixed(2)} €</div>
                            <Badge 
                              variant={order.status === "delivered" ? "default" : order.status === "confirmed" ? "secondary" : "destructive"}
                            >
                              {order.status === "pending" && "En attente"}
                              {order.status === "confirmed" && "Confirmée"}
                              {order.status === "preparing" && "En préparation"}
                              {order.status === "ready" && "Prête"}
                              {order.status === "delivered" && "Livrée"}
                            </Badge>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Orders Tab */}
          <TabsContent value="orders">
            <Card>
              <CardHeader>
                <CardTitle>Mes Commandes</CardTitle>
              </CardHeader>
              <CardContent>
                {ordersLoading ? (
                  <div className="flex items-center justify-center py-8">
                    <div className="animate-spin w-6 h-6 border-2 border-primary border-t-transparent rounded-full"></div>
                  </div>
                ) : orders.length === 0 ? (
                  <div className="text-center py-8">
                    <i className="fas fa-shopping-bag text-4xl text-muted-foreground mb-4"></i>
                    <p className="text-muted-foreground">Vous n'avez pas encore passé de commandes.</p>
                    <Button asChild className="mt-4">
                      <a href="/shop">Commander Maintenant</a>
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {orders.map((order) => (
                      <Card key={order.id} className="border">
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between mb-4">
                            <div>
                              <div className="font-semibold">Commande #{order.id.slice(-8)}</div>
                              <div className="text-sm text-muted-foreground">
                                {order.orderDate ? new Date(order.orderDate).toLocaleDateString('fr-FR', {
                                  year: 'numeric',
                                  month: 'long',
                                  day: 'numeric'
                                }) : 'Date inconnue'}
                              </div>
                            </div>
                            <Badge 
                              variant={order.status === "delivered" ? "default" : order.status === "confirmed" ? "secondary" : "destructive"}
                            >
                              {order.status === "pending" && "En attente"}
                              {order.status === "confirmed" && "Confirmée"}
                              {order.status === "preparing" && "En préparation"}
                              {order.status === "ready" && "Prête"}
                              {order.status === "delivered" && "Livrée"}
                            </Badge>
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                            <div>
                              <span className="font-medium">Type:</span> {order.deliveryType === "delivery" ? "Livraison" : "Retrait"}
                            </div>
                            <div>
                              <span className="font-medium">Total:</span> {parseFloat(order.total).toFixed(2)} €
                            </div>
                            {order.deliveryDate && (
                              <div>
                                <span className="font-medium">Date de livraison:</span> {new Date(order.deliveryDate).toLocaleDateString('fr-FR')}
                              </div>
                            )}
                            {order.deliveryAddress && (
                              <div className="md:col-span-2">
                                <span className="font-medium">Adresse:</span> {order.deliveryAddress}
                              </div>
                            )}
                          </div>
                          
                          {order.notes && (
                            <div className="mt-4 p-3 bg-muted rounded">
                              <span className="font-medium text-sm">Note:</span>
                              <p className="text-sm mt-1">{order.notes}</p>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Other tabs content will be added in next updates */}
          <TabsContent value="favorites">
            <Card>
              <CardHeader>
                <CardTitle>Mes Favoris</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Fonctionnalité en cours de développement...</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="profile">
            <Card>
              <CardHeader>
                <CardTitle>Mon Profil</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Fonctionnalité en cours de développement...</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="invoices">
            <Card>
              <CardHeader>
                <CardTitle>Mes Factures</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Fonctionnalité en cours de développement...</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notifications">
            <Card>
              <CardHeader>
                <CardTitle>Mes Notifications</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Fonctionnalité en cours de développement...</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <Footer />
    </div>
  );
}