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
      <header className="sticky top-0 z-40 nav-sticky border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center justify-between">
            {/* Menu Hamburger à gauche */}
            <div className="flex items-center">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" size="sm" className="text-foreground border-foreground/20 hover:bg-primary hover:text-primary-foreground" data-testid="button-menu">
                    <i className="fas fa-bars text-lg"></i>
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
                  <img 
                    src={logoPath} 
                    alt="MS Gourmets Logo" 
                    className="h-16 w-16 object-cover rounded-full shadow-lg border-2 border-primary/20 hover:scale-105 transition-transform"
                    data-testid="img-logo"
                  />
                </div>
              </Link>
            </div>
            
            {/* Avatar et Panier à droite */}
            <div className="flex items-center space-x-3">
              {/* Avatar utilisateur */}
              {isAuthenticated ? (
                <Link href="/dashboard">
                  <Button variant="ghost" size="sm" className="p-2 rounded-full hover:bg-primary/10" data-testid="button-user-avatar">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                      <i className="fas fa-user text-primary"></i>
                    </div>
                  </Button>
                </Link>
              ) : (
                <Button 
                  variant="ghost" 
                  size="sm"
                  className="p-2 rounded-full hover:bg-primary/10"
                  onClick={() => window.location.href = "/api/login"}
                  data-testid="button-login-avatar"
                >
                  <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                    <i className="fas fa-user text-muted-foreground"></i>
                  </div>
                </Button>
              )}
              
              {/* Panier */}
              <Button 
                variant="ghost" 
                size="sm" 
                className="relative p-2 rounded-full hover:bg-primary/10"
                onClick={() => setIsOpen(true)}
                data-testid="button-cart"
              >
                <div className="w-8 h-8 flex items-center justify-center">
                  <i className="fas fa-shopping-bag text-foreground text-lg"></i>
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
