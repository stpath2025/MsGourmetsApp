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

          {/* Favorites Tab */}
          <TabsContent value="favorites">
            <Card>
              <CardHeader>
                <CardTitle>Mes Favoris</CardTitle>
              </CardHeader>
              <CardContent>
                {favoritesLoading ? (
                  <div className="flex items-center justify-center py-8">
                    <div className="animate-spin w-6 h-6 border-2 border-primary border-t-transparent rounded-full"></div>
                  </div>
                ) : favorites.length === 0 ? (
                  <div className="text-center py-8">
                    <i className="fas fa-heart text-4xl text-muted-foreground mb-4"></i>
                    <p className="text-muted-foreground mb-4">Vous n'avez pas encore de favoris.</p>
                    <Button asChild>
                      <a href="/shop">Découvrir nos Cookies</a>
                    </Button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {favorites.map((favorite: any) => (
                      <Card key={favorite.id} className="overflow-hidden">
                        <div className="aspect-video relative">
                          <img 
                            src={favorite.product?.imageUrl} 
                            alt={favorite.product?.name} 
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <CardContent className="p-4">
                          <h3 className="font-semibold text-lg mb-2">{favorite.product?.name}</h3>
                          <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
                            {favorite.product?.description}
                          </p>
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-primary text-lg">
                              {favorite.product?.price ? parseFloat(favorite.product.price).toFixed(2) : '0.00'} €
                            </span>
                            <div className="space-x-2">
                              <Button size="sm" asChild>
                                <a href={`/shop?product=${favorite.product?.slug}`}>Voir</a>
                              </Button>
                              <Button 
                                size="sm" 
                                variant="outline"
                                onClick={async () => {
                                  try {
                                    const response = await fetch(`/api/favorites/${favorite.productId}`, {
                                      method: 'DELETE'
                                    });
                                    if (response.ok) {
                                      // Refresh favorites
                                      window.location.reload();
                                    }
                                  } catch (error) {
                                    console.error('Error removing favorite:', error);
                                  }
                                }}
                              >
                                <i className="fas fa-heart-broken"></i>
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="profile">
            <Card>
              <CardHeader>
                <CardTitle>Mon Profil</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="text-sm font-medium">Email</label>
                      <div className="mt-1 p-3 border rounded-md bg-muted">
                        {user.email || 'Non renseigné'}
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Prénom</label>
                      <div className="mt-1 p-3 border rounded-md bg-muted">
                        {user.firstName || 'Non renseigné'}
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Nom</label>
                      <div className="mt-1 p-3 border rounded-md bg-muted">
                        {user.lastName || 'Non renseigné'}
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Téléphone</label>
                      <div className="mt-1 p-3 border rounded-md bg-muted">
                        {user.phone || 'Non renseigné'}
                      </div>
                    </div>
                    <div className="md:col-span-2">
                      <label className="text-sm font-medium">Adresse</label>
                      <div className="mt-1 p-3 border rounded-md bg-muted">
                        {user.address || 'Non renseignée'}
                        {user.city && ` - ${user.city}`}
                        {user.postalCode && ` ${user.postalCode}`}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4 pt-4 border-t">
                    <div className="flex items-center space-x-2">
                      <i className="fas fa-calendar-alt text-muted-foreground"></i>
                      <span className="text-sm text-muted-foreground">
                        Membre depuis: {user.createdAt ? new Date(user.createdAt).toLocaleDateString('fr-FR') : 'Inconnu'}
                      </span>
                    </div>
                    {user.lastLoginAt && (
                      <div className="flex items-center space-x-2">
                        <i className="fas fa-clock text-muted-foreground"></i>
                        <span className="text-sm text-muted-foreground">
                          Dernière connexion: {new Date(user.lastLoginAt).toLocaleDateString('fr-FR')}
                        </span>
                      </div>
                    )}
                  </div>
                  
                  <div className="flex justify-end pt-4 border-t">
                    <Button variant="outline">
                      <i className="fas fa-edit mr-2"></i>
                      Modifier mon Profil
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="invoices">
            <Card>
              <CardHeader>
                <CardTitle>Mes Factures</CardTitle>
              </CardHeader>
              <CardContent>
                {invoicesLoading ? (
                  <div className="flex items-center justify-center py-8">
                    <div className="animate-spin w-6 h-6 border-2 border-primary border-t-transparent rounded-full"></div>
                  </div>
                ) : invoices.length === 0 ? (
                  <div className="text-center py-8">
                    <i className="fas fa-file-invoice text-4xl text-muted-foreground mb-4"></i>
                    <p className="text-muted-foreground">Aucune facture disponible.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {invoices.map((invoice) => (
                      <Card key={invoice.id} className="border">
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between mb-4">
                            <div>
                              <div className="font-semibold">Facture #{invoice.invoiceNumber}</div>
                              <div className="text-sm text-muted-foreground">
                                Émise le {invoice.createdAt ? new Date(invoice.createdAt).toLocaleDateString('fr-FR') : 'Date inconnue'}
                              </div>
                            </div>
                            <Badge 
                              variant={invoice.status === "paid" ? "default" : invoice.status === "overdue" ? "destructive" : "secondary"}
                            >
                              {invoice.status === "paid" && "Payée"}
                              {invoice.status === "sent" && "Envoyée"}
                              {invoice.status === "draft" && "Brouillon"}
                              {invoice.status === "overdue" && "En retard"}
                              {invoice.status === "cancelled" && "Annulée"}
                            </Badge>
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                            <div>
                              <span className="font-medium">Sous-total:</span> {parseFloat(invoice.subtotal).toFixed(2)} €
                            </div>
                            <div>
                              <span className="font-medium">Frais de livraison:</span> {parseFloat(invoice.deliveryFee || "0").toFixed(2)} €
                            </div>
                            <div>
                              <span className="font-medium text-primary">Total:</span> {parseFloat(invoice.total).toFixed(2)} €
                            </div>
                          </div>
                          
                          {invoice.dueDate && (
                            <div className="mt-4 text-sm">
                              <span className="font-medium">Date d'échéance:</span> {new Date(invoice.dueDate).toLocaleDateString('fr-FR')}
                            </div>
                          )}
                          
                          {invoice.paidAt && (
                            <div className="mt-2 text-sm text-green-600">
                              <span className="font-medium">Payée le:</span> {new Date(invoice.paidAt).toLocaleDateString('fr-FR')}
                            </div>
                          )}
                          
                          <div className="flex justify-end mt-4 space-x-2">
                            {invoice.pdfUrl ? (
                              <Button size="sm" variant="outline" asChild>
                                <a href={invoice.pdfUrl} target="_blank" rel="noopener noreferrer">
                                  <i className="fas fa-download mr-2"></i>
                                  Télécharger PDF
                                </a>
                              </Button>
                            ) : (
                              <Button size="sm" variant="outline" disabled>
                                <i className="fas fa-file-pdf mr-2"></i>
                                PDF en génération
                              </Button>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notifications">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Mes Notifications</CardTitle>
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={async () => {
                      try {
                        await fetch('/api/notifications/read-all', { method: 'POST' });
                        // Refresh notifications
                        window.location.reload();
                      } catch (error) {
                        console.error('Error marking all notifications as read:', error);
                      }
                    }}
                  >
                    Tout marquer lu
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {notificationsLoading ? (
                  <div className="flex items-center justify-center py-8">
                    <div className="animate-spin w-6 h-6 border-2 border-primary border-t-transparent rounded-full"></div>
                  </div>
                ) : notifications.length === 0 ? (
                  <div className="text-center py-8">
                    <i className="fas fa-bell text-4xl text-muted-foreground mb-4"></i>
                    <p className="text-muted-foreground">Aucune notification.</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {notifications.map((notification) => (
                      <Card key={notification.id} className={`border transition-colors ${!notification.isRead ? 'bg-blue-50 border-blue-200' : ''}`}>
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center space-x-2 mb-2">
                                <div className={`p-1 rounded-full ${
                                  notification.type === 'order_status' ? 'bg-green-100 text-green-600' :
                                  notification.type === 'payment' ? 'bg-blue-100 text-blue-600' :
                                  notification.type === 'delivery' ? 'bg-yellow-100 text-yellow-600' :
                                  notification.type === 'promo' ? 'bg-purple-100 text-purple-600' :
                                  'bg-gray-100 text-gray-600'
                                }`}>
                                  <i className={`fas ${
                                    notification.type === 'order_status' ? 'fa-shopping-bag' :
                                    notification.type === 'payment' ? 'fa-credit-card' :
                                    notification.type === 'delivery' ? 'fa-truck' :
                                    notification.type === 'promo' ? 'fa-gift' :
                                    'fa-bell'
                                  } text-xs`}></i>
                                </div>
                                <div className="font-semibold">{notification.title}</div>
                                {!notification.isRead && (
                                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                )}
                              </div>
                              <p className="text-sm text-muted-foreground mb-2">
                                {notification.message}
                              </p>
                              <div className="text-xs text-muted-foreground">
                                {notification.createdAt ? new Date(notification.createdAt).toLocaleString('fr-FR') : 'Date inconnue'}
                              </div>
                            </div>
                            <div className="flex space-x-1">
                              {!notification.isRead && (
                                <Button 
                                  size="sm" 
                                  variant="ghost"
                                  onClick={async () => {
                                    try {
                                      await fetch(`/api/notifications/${notification.id}/read`, { method: 'POST' });
                                      // Refresh notifications
                                      window.location.reload();
                                    } catch (error) {
                                      console.error('Error marking notification as read:', error);
                                    }
                                  }}
                                >
                                  <i className="fas fa-check text-xs"></i>
                                </Button>
                              )}
                              <Button 
                                size="sm" 
                                variant="ghost"
                                onClick={async () => {
                                  try {
                                    await fetch(`/api/notifications/${notification.id}`, { method: 'DELETE' });
                                    // Refresh notifications
                                    window.location.reload();
                                  } catch (error) {
                                    console.error('Error deleting notification:', error);
                                  }
                                }}
                              >
                                <i className="fas fa-trash text-xs"></i>
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <Footer />
    </div>
  );
}