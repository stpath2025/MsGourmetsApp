import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";

export default function AdminDashboard() {
  const { user, isAuthenticated, isLoading } = useAuth();

  // Redirect if not admin
  useEffect(() => {
    if (!isLoading && (!isAuthenticated || user?.role !== 'admin')) {
      window.location.href = '/';
    }
  }, [isAuthenticated, isLoading, user]);

  // Fetch admin statistics
  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ["/api/admin/stats"],
    enabled: isAuthenticated && user?.role === 'admin',
  });

  // Fetch all orders for admin
  const { data: adminOrdersData, isLoading: ordersLoading } = useQuery({
    queryKey: ["/api/admin/orders"],
    enabled: isAuthenticated && user?.role === 'admin',
  });
  const adminOrders = (adminOrdersData as any[]) || [];

  // Fetch all users for admin
  const { data: allUsersData, isLoading: usersLoading } = useQuery({
    queryKey: ["/api/admin/users"],
    enabled: isAuthenticated && user?.role === 'admin',
  });
  const allUsers = (allUsersData as any[]) || [];

  // Fetch all reviews for moderation
  const { data: allReviewsData, isLoading: reviewsLoading } = useQuery({
    queryKey: ["/api/admin/reviews"],
    enabled: isAuthenticated && user?.role === 'admin',
  });
  const allReviews = (allReviewsData as any[]) || [];

  // Fetch products for management
  const { data: productsData, isLoading: productsLoading } = useQuery({
    queryKey: ["/api/products"],
    enabled: isAuthenticated && user?.role === 'admin',
  });
  const products = (productsData as any[]) || [];

  const [orderFilter, setOrderFilter] = useState("all");
  const [userFilter, setUserFilter] = useState("");
  const [reviewFilter, setReviewFilter] = useState("all");

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full"></div>
      </div>
    );
  }

  if (!isAuthenticated || user?.role !== 'admin') {
    return null;
  }

  const filteredOrders = adminOrders.filter((order: any) => {
    if (orderFilter === "all") return true;
    return order.status === orderFilter;
  });

  const filteredUsers = allUsers.filter((user: any) => {
    if (!userFilter) return true;
    return user.email?.toLowerCase().includes(userFilter.toLowerCase()) ||
           user.firstName?.toLowerCase().includes(userFilter.toLowerCase()) ||
           user.lastName?.toLowerCase().includes(userFilter.toLowerCase());
  });

  const filteredReviews = allReviews.filter((review: any) => {
    if (reviewFilter === "all") return true;
    if (reviewFilter === "pending") return !review.isModerated;
    if (reviewFilter === "approved") return review.isModerated && review.isApproved;
    if (reviewFilter === "rejected") return review.isModerated && !review.isApproved;
    return true;
  });

  return (
    <div className="min-h-screen">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        {/* Admin Dashboard Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-primary mb-2">Dashboard Administrateur</h1>
          <p className="text-muted-foreground">Gestion complète de MS Gourmets</p>
        </div>

        {/* Statistics Overview */}
        {statsLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            {[...Array(4)].map((_, i) => (
              <Card key={i}>
                <CardContent className="p-6">
                  <div className="animate-pulse">
                    <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                    <div className="h-8 bg-gray-200 rounded w-1/2"></div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <i className="fas fa-shopping-bag text-blue-600"></i>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-muted-foreground">Commandes Total</p>
                    <p className="text-2xl font-bold">{(stats as any)?.totalOrders || 0}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <i className="fas fa-euro-sign text-green-600"></i>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-muted-foreground">Revenus Totaux</p>
                    <p className="text-2xl font-bold">{(stats as any)?.totalRevenue ? parseFloat((stats as any).totalRevenue).toFixed(2) : '0.00'} €</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <div className="p-2 bg-yellow-100 rounded-lg">
                    <i className="fas fa-users text-yellow-600"></i>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-muted-foreground">Clients Actifs</p>
                    <p className="text-2xl font-bold">{(stats as any)?.totalUsers || 0}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <i className="fas fa-clock text-purple-600"></i>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-muted-foreground">En Attente</p>
                    <p className="text-2xl font-bold">{(stats as any)?.pendingOrders || 0}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        <Tabs defaultValue="orders" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="orders">
              <i className="fas fa-shopping-cart mr-2"></i>
              Commandes
            </TabsTrigger>
            <TabsTrigger value="users">
              <i className="fas fa-users mr-2"></i>
              Utilisateurs
            </TabsTrigger>
            <TabsTrigger value="products">
              <i className="fas fa-cookie mr-2"></i>
              Produits
            </TabsTrigger>
            <TabsTrigger value="reviews">
              <i className="fas fa-star mr-2"></i>
              Avis
            </TabsTrigger>
            <TabsTrigger value="analytics">
              <i className="fas fa-chart-bar mr-2"></i>
              Analytics
            </TabsTrigger>
          </TabsList>

          {/* Orders Management */}
          <TabsContent value="orders">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Gestion des Commandes</CardTitle>
                    <CardDescription>Gérer toutes les commandes clients</CardDescription>
                  </div>
                  <Select value={orderFilter} onValueChange={setOrderFilter}>
                    <SelectTrigger className="w-48">
                      <SelectValue placeholder="Filtrer par statut" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Toutes</SelectItem>
                      <SelectItem value="pending">En attente</SelectItem>
                      <SelectItem value="processing">En cours</SelectItem>
                      <SelectItem value="shipped">Expédiées</SelectItem>
                      <SelectItem value="delivered">Livrées</SelectItem>
                      <SelectItem value="cancelled">Annulées</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardHeader>
              <CardContent>
                {ordersLoading ? (
                  <div className="flex items-center justify-center py-8">
                    <div className="animate-spin w-6 h-6 border-2 border-primary border-t-transparent rounded-full"></div>
                  </div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Numéro</TableHead>
                        <TableHead>Client</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Total</TableHead>
                        <TableHead>Statut</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredOrders.map((order: any) => (
                        <TableRow key={order.id}>
                          <TableCell className="font-medium">#{order.orderNumber}</TableCell>
                          <TableCell>
                            {order.user ? `${order.user.firstName} ${order.user.lastName}` : order.customerEmail}
                          </TableCell>
                          <TableCell>
                            {order.createdAt ? new Date(order.createdAt).toLocaleDateString('fr-FR') : 'N/A'}
                          </TableCell>
                          <TableCell className="font-medium">
                            {parseFloat(order.totalAmount || "0").toFixed(2)} €
                          </TableCell>
                          <TableCell>
                            <Badge variant={
                              order.status === "delivered" ? "default" :
                              order.status === "cancelled" ? "destructive" :
                              order.status === "shipped" ? "default" :
                              "secondary"
                            }>
                              {order.status === "pending" && "En attente"}
                              {order.status === "processing" && "En cours"}
                              {order.status === "shipped" && "Expédiée"}
                              {order.status === "delivered" && "Livrée"}
                              {order.status === "cancelled" && "Annulée"}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex space-x-2">
                              <Select
                                value={order.status}
                                onValueChange={async (newStatus) => {
                                  try {
                                    await fetch(`/api/admin/orders/${order.id}/status`, {
                                      method: 'PATCH',
                                      headers: { 'Content-Type': 'application/json' },
                                      body: JSON.stringify({ status: newStatus })
                                    });
                                    window.location.reload();
                                  } catch (error) {
                                    console.error('Error updating order status:', error);
                                  }
                                }}
                              >
                                <SelectTrigger className="w-32">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="pending">En attente</SelectItem>
                                  <SelectItem value="processing">En cours</SelectItem>
                                  <SelectItem value="shipped">Expédiée</SelectItem>
                                  <SelectItem value="delivered">Livrée</SelectItem>
                                  <SelectItem value="cancelled">Annulée</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Users Management */}
          <TabsContent value="users">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Gestion des Utilisateurs</CardTitle>
                    <CardDescription>Gérer tous les comptes utilisateurs</CardDescription>
                  </div>
                  <Input
                    placeholder="Rechercher un utilisateur..."
                    value={userFilter}
                    onChange={(e) => setUserFilter(e.target.value)}
                    className="w-64"
                  />
                </div>
              </CardHeader>
              <CardContent>
                {usersLoading ? (
                  <div className="flex items-center justify-center py-8">
                    <div className="animate-spin w-6 h-6 border-2 border-primary border-t-transparent rounded-full"></div>
                  </div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Utilisateur</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Rôle</TableHead>
                        <TableHead>Date d'inscription</TableHead>
                        <TableHead>Commandes</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredUsers.map((user: any) => (
                        <TableRow key={user.id}>
                          <TableCell>
                            <div className="flex items-center space-x-3">
                              <img
                                src={user.profileImageUrl || '/default-avatar.png'}
                                alt={`${user.firstName} ${user.lastName}`}
                                className="w-8 h-8 rounded-full object-cover"
                              />
                              <span className="font-medium">
                                {user.firstName} {user.lastName}
                              </span>
                            </div>
                          </TableCell>
                          <TableCell>{user.email}</TableCell>
                          <TableCell>
                            <Badge variant={user.role === 'admin' ? 'default' : 'secondary'}>
                              {user.role === 'admin' ? 'Admin' : 'Client'}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            {user.createdAt ? new Date(user.createdAt).toLocaleDateString('fr-FR') : 'N/A'}
                          </TableCell>
                          <TableCell>
                            <span className="text-sm text-muted-foreground">
                              {user._count?.orders || 0} commande(s)
                            </span>
                          </TableCell>
                          <TableCell>
                            <Select
                              value={user.role}
                              onValueChange={async (newRole) => {
                                try {
                                  await fetch(`/api/admin/users/${user.id}/role`, {
                                    method: 'PATCH',
                                    headers: { 'Content-Type': 'application/json' },
                                    body: JSON.stringify({ role: newRole })
                                  });
                                  window.location.reload();
                                } catch (error) {
                                  console.error('Error updating user role:', error);
                                }
                              }}
                            >
                              <SelectTrigger className="w-24">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="client">Client</SelectItem>
                                <SelectItem value="admin">Admin</SelectItem>
                              </SelectContent>
                            </Select>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Products Management */}
          <TabsContent value="products">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Gestion des Produits</CardTitle>
                    <CardDescription>Gérer le catalogue de produits</CardDescription>
                  </div>
                  <Button>
                    <i className="fas fa-plus mr-2"></i>
                    Ajouter un Produit
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {productsLoading ? (
                  <div className="flex items-center justify-center py-8">
                    <div className="animate-spin w-6 h-6 border-2 border-primary border-t-transparent rounded-full"></div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {products.map((product: any) => (
                      <Card key={product.id} className="overflow-hidden">
                        <div className="aspect-video relative">
                          <img 
                            src={product.imageUrl} 
                            alt={product.name} 
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <CardContent className="p-4">
                          <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
                          <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
                            {product.description}
                          </p>
                          <div className="flex items-center justify-between mb-4">
                            <span className="font-bold text-primary text-lg">
                              {parseFloat(product.price).toFixed(2)} €
                            </span>
                            <Badge variant={product.inStock ? "default" : "destructive"}>
                              {product.inStock ? "En Stock" : "Rupture"}
                            </Badge>
                          </div>
                          <div className="flex space-x-2">
                            <Button size="sm" variant="outline" className="flex-1">
                              <i className="fas fa-edit mr-1"></i>
                              Modifier
                            </Button>
                            <Button size="sm" variant="destructive" className="flex-1">
                              <i className="fas fa-trash mr-1"></i>
                              Supprimer
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Reviews Management */}
          <TabsContent value="reviews">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Modération des Avis</CardTitle>
                    <CardDescription>Gérer et modérer les avis clients</CardDescription>
                  </div>
                  <Select value={reviewFilter} onValueChange={setReviewFilter}>
                    <SelectTrigger className="w-48">
                      <SelectValue placeholder="Filtrer par statut" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Tous</SelectItem>
                      <SelectItem value="pending">En attente</SelectItem>
                      <SelectItem value="approved">Approuvés</SelectItem>
                      <SelectItem value="rejected">Rejetés</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardHeader>
              <CardContent>
                {reviewsLoading ? (
                  <div className="flex items-center justify-center py-8">
                    <div className="animate-spin w-6 h-6 border-2 border-primary border-t-transparent rounded-full"></div>
                  </div>
                ) : filteredReviews.length === 0 ? (
                  <div className="text-center py-8">
                    <i className="fas fa-star text-4xl text-muted-foreground mb-4"></i>
                    <p className="text-muted-foreground">Aucun avis à modérer.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {filteredReviews.map((review: any) => (
                      <Card key={review.id} className="border">
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between mb-4">
                            <div className="flex-1">
                              <div className="flex items-center space-x-2 mb-2">
                                <span className="font-semibold">
                                  {review.user ? `${review.user.firstName} ${review.user.lastName}` : 'Utilisateur anonyme'}
                                </span>
                                <div className="flex">
                                  {[...Array(5)].map((_, i) => (
                                    <i
                                      key={i}
                                      className={`fas fa-star text-sm ${
                                        i < review.rating ? 'text-yellow-400' : 'text-gray-300'
                                      }`}
                                    ></i>
                                  ))}
                                </div>
                                <Badge variant={
                                  !review.isModerated ? "secondary" :
                                  review.isApproved ? "default" : "destructive"
                                }>
                                  {!review.isModerated ? "En attente" : review.isApproved ? "Approuvé" : "Rejeté"}
                                </Badge>
                              </div>
                              <p className="text-sm text-muted-foreground mb-2">
                                Produit: {review.product?.name || 'Produit supprimé'}
                              </p>
                              <p className="mb-3">{review.comment}</p>
                              <div className="text-xs text-muted-foreground">
                                {review.createdAt ? new Date(review.createdAt).toLocaleDateString('fr-FR') : 'Date inconnue'}
                              </div>
                            </div>
                            {!review.isModerated && (
                              <div className="flex space-x-2 ml-4">
                                <Button 
                                  size="sm" 
                                  variant="default"
                                  onClick={async () => {
                                    try {
                                      await fetch(`/api/admin/reviews/${review.id}/approve`, { method: 'POST' });
                                      window.location.reload();
                                    } catch (error) {
                                      console.error('Error approving review:', error);
                                    }
                                  }}
                                >
                                  <i className="fas fa-check mr-1"></i>
                                  Approuver
                                </Button>
                                <Button 
                                  size="sm" 
                                  variant="destructive"
                                  onClick={async () => {
                                    try {
                                      await fetch(`/api/admin/reviews/${review.id}/reject`, { method: 'POST' });
                                      window.location.reload();
                                    } catch (error) {
                                      console.error('Error rejecting review:', error);
                                    }
                                  }}
                                >
                                  <i className="fas fa-times mr-1"></i>
                                  Rejeter
                                </Button>
                              </div>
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

          {/* Analytics */}
          <TabsContent value="analytics">
            <Card>
              <CardHeader>
                <CardTitle>Analytics et Rapports</CardTitle>
                <CardDescription>Analysez les performances de votre boutique</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Ventes par Mois</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-center py-8">
                        <i className="fas fa-chart-line text-4xl text-muted-foreground mb-4"></i>
                        <p className="text-muted-foreground">Graphiques en cours de développement</p>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Produits les Plus Vendus</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-center py-8">
                        <i className="fas fa-chart-pie text-4xl text-muted-foreground mb-4"></i>
                        <p className="text-muted-foreground">Statistiques en cours de développement</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
                
                <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card>
                    <CardContent className="p-6 text-center">
                      <i className="fas fa-coins text-2xl text-yellow-600 mb-2"></i>
                      <p className="text-sm text-muted-foreground">Revenus ce Mois</p>
                      <p className="text-xl font-bold">{(stats as any)?.monthlyRevenue ? parseFloat((stats as any).monthlyRevenue).toFixed(2) : '0.00'} €</p>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-6 text-center">
                      <i className="fas fa-shopping-cart text-2xl text-blue-600 mb-2"></i>
                      <p className="text-sm text-muted-foreground">Commandes ce Mois</p>
                      <p className="text-xl font-bold">{(stats as any)?.monthlyOrders || 0}</p>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-6 text-center">
                      <i className="fas fa-user-plus text-2xl text-green-600 mb-2"></i>
                      <p className="text-sm text-muted-foreground">Nouveaux Clients</p>
                      <p className="text-xl font-bold">{(stats as any)?.newUsers || 0}</p>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <Footer />
    </div>
  );
}