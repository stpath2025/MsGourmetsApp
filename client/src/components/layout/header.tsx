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
            <div className="flex items-center space-x-8">
              <Link href="/">
                <div className="flex items-center space-x-2" data-testid="link-home">
                  <img 
                    src={logoPath} 
                    alt="MS Gourmets Logo" 
                    className="h-16 w-16 object-cover rounded-full shadow-lg border-2 border-primary/20"
                    data-testid="img-logo"
                  />
                </div>
              </Link>
              <div className="hidden md:flex space-x-6">
                {navigation.map((item) => (
                  <Link key={item.name} href={item.href}>
                    <span 
                      className={`transition-colors ${
                        item.current 
                          ? "text-primary font-semibold" 
                          : "text-foreground hover:text-primary"
                      }`}
                      data-testid={`link-nav-${item.name.toLowerCase()}`}
                    >
                      {item.name}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Account Button */}
              {isAuthenticated ? (
                <Link href="/account">
                  <Button variant="outline" size="sm" className="text-foreground border-foreground/20 hover:bg-primary hover:text-primary-foreground" data-testid="button-account">
                    <i className="fas fa-user mr-2"></i>
                    Mon Compte
                  </Button>
                </Link>
              ) : (
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="text-foreground border-foreground/20 hover:bg-primary hover:text-primary-foreground"
                  onClick={() => window.location.href = "/api/login"}
                  data-testid="button-login"
                >
                  <i className="fas fa-user mr-2"></i>
                  Se Connecter
                </Button>
              )}
              
              {/* Cart Button */}
              <Button 
                variant="outline" 
                size="sm" 
                className="relative text-foreground border-foreground/20 hover:bg-primary hover:text-primary-foreground"
                onClick={() => setIsOpen(true)}
                data-testid="button-cart"
              >
                <i className="fas fa-shopping-bag"></i>
                {itemCount > 0 && (
                  <Badge 
                    className="absolute -top-2 -right-2 h-5 w-5 p-0 flex items-center justify-center text-xs bg-primary text-primary-foreground"
                    data-testid="badge-cart-count"
                  >
                    {itemCount}
                  </Badge>
                )}
              </Button>
              
              {/* Mobile Menu */}
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" size="sm" className="md:hidden text-foreground border-foreground/20 hover:bg-primary hover:text-primary-foreground" data-testid="button-mobile-menu">
                    <i className="fas fa-bars text-lg"></i>
                  </Button>
                </SheetTrigger>
                <SheetContent>
                  <div className="flex flex-col space-y-4 mt-8">
                    {navigation.map((item) => (
                      <Link key={item.name} href={item.href}>
                        <Button 
                          variant={item.current ? "default" : "ghost"} 
                          className="w-full justify-start"
                          data-testid={`link-mobile-${item.name.toLowerCase()}`}
                        >
                          {item.name}
                        </Button>
                      </Link>
                    ))}
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </nav>
        </div>
      </header>

      <CartModal />
    </>
  );
}
