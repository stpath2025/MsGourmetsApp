import { Link, useLocation } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import { useCart } from "@/components/cart/cart-provider";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import CartModal from "@/components/cart/cart-modal";
import logoPath from "@assets/IMG_20250827_083404_1756969943081.jpg";

export default function Header() {
  const [location] = useLocation();
  const { isAuthenticated } = useAuth();
  const { itemCount, isOpen, setIsOpen } = useCart();

  const navigation = [
    { name: "Accueil", href: "/", current: location === "/" },
    { name: "Produits", href: "/products", current: location === "/products" },
    { name: "Boutique", href: "/shop", current: location === "/shop" },
    { name: "À propos", href: "/about", current: location === "/about" },
    { name: "Contact", href: "/contact", current: location === "/contact" },
    ...(isAuthenticated ? [{ name: "Mon Espace", href: "/dashboard", current: location === "/dashboard" }] : []),
  ];

  return (
    <>
      {/* Barre de notification en haut */}
      <div className="bg-primary text-primary-foreground text-center py-2 text-sm font-medium overflow-hidden">
        <div className="animate-scroll whitespace-nowrap">
          Nos cookies sont livrés jusqu'à vous en moins de 48h - Livraison gratuite dès 30€ - Fabriqué artisanalement à Valenciennes
        </div>
      </div>
      
      <header className="sticky top-0 z-40 border-b border-border" style={{backgroundColor: '#fbeee6'}}>
        <div className="container mx-auto px-4 py-6">
          <nav className="flex items-center justify-between">
            {/* Menu Hamburger à gauche */}
            <div className="flex items-center">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="sm" className="hover:bg-gray-100" data-testid="button-menu">
                    <i className="fas fa-bars text-xl font-black" style={{color: '#000'}}></i>
                  </Button>
                </SheetTrigger>
                <SheetContent side="left">
                  <div className="flex flex-col space-y-4 mt-8">
                    <div className="text-xl font-serif font-bold text-foreground mb-6">
                      MS<span className="text-primary">Gourmets</span>
                    </div>
                    {navigation.map((item) => (
                      <Link key={item.name} href={item.href}>
                        <Button 
                          variant={item.current ? "default" : "ghost"} 
                          className="w-full justify-start text-left"
                          data-testid={`link-menu-${item.name.toLowerCase()}`}
                        >
                          {item.name}
                        </Button>
                      </Link>
                    ))}
                  </div>
                </SheetContent>
              </Sheet>
            </div>

            {/* Logo au centre */}
            <div className="absolute left-1/2 transform -translate-x-1/2">
              <Link href="/">
                <div className="flex items-center" data-testid="link-home">
                  <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center hover:scale-105 transition-transform">
                    <img 
                      src={logoPath} 
                      alt="MS Gourmets Logo" 
                      className="h-16 w-16 object-cover rounded-full"
                      data-testid="img-logo"
                    />
                  </div>
                </div>
              </Link>
            </div>
            
            {/* Avatar et Panier à droite */}
            <div className="flex items-center space-x-3">
              {/* Avatar utilisateur */}
              {isAuthenticated ? (
                <Link href="/dashboard">
                  <Button variant="ghost" size="sm" className="p-2 rounded-full hover:bg-gray-100" data-testid="button-user-avatar">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center">
                      <i className="fas fa-user text-xl font-black" style={{color: '#000'}}></i>
                    </div>
                  </Button>
                </Link>
              ) : (
                <Button 
                  variant="ghost" 
                  size="sm"
                  className="p-2 rounded-full hover:bg-gray-100"
                  onClick={() => window.location.href = "/api/login"}
                  data-testid="button-login-avatar"
                >
                  <div className="w-8 h-8 rounded-full flex items-center justify-center">
                    <i className="fas fa-user text-xl font-black" style={{color: '#000'}}></i>
                  </div>
                </Button>
              )}
              
              {/* Panier */}
              <Button 
                variant="ghost" 
                size="sm" 
                className="relative p-2 rounded-full hover:bg-gray-100"
                onClick={() => setIsOpen(true)}
                data-testid="button-cart"
              >
                <div className="w-8 h-8 flex items-center justify-center">
                  <i className="fas fa-shopping-bag text-xl font-black" style={{color: '#000'}}></i>
                  {itemCount > 0 && (
                    <Badge 
                      className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center text-xs bg-primary text-primary-foreground"
                      data-testid="badge-cart-count"
                    >
                      {itemCount}
                    </Badge>
                  )}
                </div>
              </Button>
            </div>
          </nav>
        </div>
      </header>

      <CartModal />
    </>
  );
}
